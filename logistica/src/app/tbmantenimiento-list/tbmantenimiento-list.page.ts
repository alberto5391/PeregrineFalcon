import { Router } from '@angular/router';
import * as apariencia from '../services/apariencia';
import { FILTROS_MANTENIMIENTO } from '../services/filtros-listas';
import { AuthService } from '../services/auth';
import { Component, OnInit } from '@angular/core';
import { AlertController, ModalController } from '@ionic/angular';
import { firstValueFrom } from 'rxjs';
import { TbmantenimientoService } from '../services/tbmantenimiento';
import { TbmantenimientoFormPage } from '../tbmantenimiento-form/tbmantenimiento-form.page';

// Registro tal como llega de Directus (incluye relaciones expandidas).
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type TbMantenimiento = any;

@Component({
  selector: 'app-tbmantenimiento-list',
  templateUrl: './tbmantenimiento-list.page.html',
  styleUrls: ['./tbmantenimiento-list.page.scss'],
  standalone: false,
})
export class TbmantenimientoListPage implements OnInit {
  total: number = 0;
  paginaActual: number = 1;
  porPagina: number = 5;
  busqueda: string = '';
  cargando: boolean = true;
  // Campos del listado, con los nombres de las relaciones para la tarjeta.
  campos: string = '*,fkvehiculo.placa,fkvehiculo.marca,fkvehiculo.modelo';
  ap = apariencia;

  // Filtro rápido (segmentos de arriba).
  grupos = FILTROS_MANTENIMIENTO;
  grupoActual: string = 'todos';

  private get filtroGrupo(): object | null {
    return this.grupos.find(g => g.clave === this.grupoActual)?.filtro ?? null;
  }

  async cambiarGrupo(event: CustomEvent<{ value?: string | number | null }>): Promise<void> {
    this.grupoActual = String(event.detail.value ?? 'todos');
    this.paginaActual = 1;
    await this.cargarDatos();
  }

  titulo: string = 'Mantenimiento';

  mantenimientos: TbMantenimiento[] = [];

  constructor(
    private modalController: ModalController,
    private alertController: AlertController,
    private tbmantenimientoService: TbmantenimientoService,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    void this.cargarDatos();
  }

  async cargarMantenimientos(): Promise<void> {
    try {
      this.mantenimientos = await firstValueFrom(this.tbmantenimientoService.listado<TbMantenimiento>(this.paginaActual, this.porPagina, this.busqueda, this.campos, this.filtroGrupo));
    } catch (error) {
      console.error('Error al cargar mantenimientos:', error);
    } finally {
      this.cargando = false;
    }
  }

  getKeys(obj: any): string[] {
    return Object.keys(obj).filter(key => key !== 'idmantenimiento' && key !== 'imagen');
  }

  async nuevoMantenimiento(): Promise<void> {
    const modal = await this.modalController.create({
      component: TbmantenimientoFormPage,
      breakpoints: [0, 1],
      initialBreakpoint: 1
    });

    await modal.present();

    const { data } = await modal.onDidDismiss();

    if (data?.guardado) {
      await this.cargarDatos();
    }
  }

  async editarMantenimiento(id: number | undefined): Promise<void> {
    if (id === undefined) {
      return;
    }

    const modal = await this.modalController.create({
      component: TbmantenimientoFormPage,
      componentProps: {
        id: id
      },
      breakpoints: [0, 1],
      initialBreakpoint: 1
    });

    await modal.present();

    const { data } = await modal.onDidDismiss();

    if (data?.guardado) {
      await this.cargarDatos();
    }
  }

  async confirmarEliminar(id: number | undefined, nombre: string): Promise<void> {
    if (id === undefined) {
      return;
    }

    const alerta = await this.alertController.create({
      header: 'Eliminar mantenimiento',
      message: `¿Estás seguro de eliminar el mantenimiento "${nombre}"?`,
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Eliminar',
          role: 'destructive',
          handler: () => {
            void this.eliminarMantenimiento(id);
          }
        }
      ]
    });

    await alerta.present();
  }

  async eliminarMantenimiento(id: number): Promise<void> {
    try {
      await firstValueFrom(this.tbmantenimientoService.eliminar(id));

      const alerta = await this.alertController.create({
        header: 'Mantenimiento eliminado',
        message: 'El mantenimiento fue eliminado correctamente.',
        buttons: ['Aceptar']
      });

      await alerta.present();
      await alerta.onDidDismiss();

      await this.cargarDatos();
    } catch (error) {
      console.error('Error al eliminar el mantenimiento:', error);

      const alerta = await this.alertController.create({
        header: 'Error',
        message: 'No fue posible eliminar el mantenimiento. Revisa la conexión, los permisos de eliminación en Directus y las relaciones del registro.',
        buttons: ['Aceptar']
      });

      await alerta.present();
    }
  }

  async cargarTotal(): Promise<void> {
    try {
      this.total = await firstValueFrom(this.tbmantenimientoService.total(this.busqueda, this.filtroGrupo));
    } catch (error) {
      console.error(
        'Error al obtener el total de tbmantenimiento:',
        error
      );

      this.total = 0;
    }
  }

  private ajustarPaginaActual(): void {
    const totalPaginas = Math.ceil(
      this.total / this.porPagina
    );

    if (totalPaginas === 0) {
      this.paginaActual = 1;
      return;
    }

    if (this.paginaActual > totalPaginas) {
      this.paginaActual = totalPaginas;
    }
  }

  async cargarDatos(): Promise<void> {
    await this.cargarTotal();
    this.ajustarPaginaActual();
    await this.cargarMantenimientos();
  }

  async cambiarPagina(
    pagina: number
  ): Promise<void> {
    this.paginaActual = pagina;
    await this.cargarMantenimientos();
  }


  async handleInput(event: CustomEvent<{ value?: string | null }>): Promise<void> {
    this.busqueda = event.detail.value ?? '';
    this.paginaActual = 1;
    await this.cargarDatos();
  }

  async cerrarSesion(): Promise<void> {
    try { await this.auth.cerrarSesion(); }
    finally { await this.router.navigateByUrl('/login', { replaceUrl: true }); }
  }
}
