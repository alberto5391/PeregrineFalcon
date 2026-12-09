import { Router } from '@angular/router';
import * as apariencia from '../services/apariencia';
import { FILTROS_SUCURSALES } from '../services/filtros-listas';
import { AuthService } from '../services/auth';
import { Component, OnInit } from '@angular/core';
import { AlertController, ModalController } from '@ionic/angular';
import { firstValueFrom } from 'rxjs';
import { SucursalesService } from '../services/sucursales';
import { SucursalesFormPage } from '../sucursales-form/sucursales-form.page';

// Registro tal como llega de Directus (incluye relaciones expandidas).
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Sucursal = any;

@Component({
  selector: 'app-sucursales-list',
  templateUrl: './sucursales-list.page.html',
  styleUrls: ['./sucursales-list.page.scss'],
  standalone: false,
})
export class SucursalesListPage implements OnInit {
  total: number = 0;
  paginaActual: number = 1;
  porPagina: number = 5;
  busqueda: string = '';
  cargando: boolean = true;
  // Campos del listado, con los nombres de las relaciones para la tarjeta.
  campos: string = '*,fkmun.munnombre,fkmun.fkestado.estadonombre';
  ap = apariencia;

  // Filtro rápido (segmentos de arriba).
  grupos = FILTROS_SUCURSALES;
  grupoActual: string = 'todos';

  private get filtroGrupo(): object | null {
    return this.grupos.find(g => g.clave === this.grupoActual)?.filtro ?? null;
  }

  async cambiarGrupo(event: CustomEvent<{ value?: string | number | null }>): Promise<void> {
    this.grupoActual = String(event.detail.value ?? 'todos');
    this.paginaActual = 1;
    await this.cargarDatos();
  }

  titulo: string = 'Sucursales';

  sucursales: Sucursal[] = [];

  constructor(
    private modalController: ModalController,
    private alertController: AlertController,
    private sucursalesService: SucursalesService,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    void this.cargarDatos();
  }

  async cargarSucursales(): Promise<void> {
    try {
      this.sucursales = await firstValueFrom(this.sucursalesService.listado<Sucursal>(this.paginaActual, this.porPagina, this.busqueda, this.campos, this.filtroGrupo));
    } catch (error) {
      console.error('Error al cargar sucursales:', error);
    } finally {
      this.cargando = false;
    }
  }

  getKeys(obj: any): string[] {
    return Object.keys(obj).filter(key => key !== 'idsucursal');
  }

  async nuevaSucursal(): Promise<void> {
    const modal = await this.modalController.create({
      component: SucursalesFormPage,
      breakpoints: [0, 1],
      initialBreakpoint: 1
    });

    await modal.present();

    const { data } = await modal.onDidDismiss();

    if (data?.guardado) {
      await this.cargarDatos();
    }
  }

  async editarSucursal(id: number | undefined): Promise<void> {
    if (id === undefined) {
      return;
    }

    const modal = await this.modalController.create({
      component: SucursalesFormPage,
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
      header: 'Eliminar sucursal',
      message: `¿Estás seguro de eliminar la sucursal "${nombre}"?`,
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Eliminar',
          role: 'destructive',
          handler: () => {
            void this.eliminarSucursal(id);
          }
        }
      ]
    });

    await alerta.present();
  }

  async eliminarSucursal(id: number): Promise<void> {
    try {
      await firstValueFrom(this.sucursalesService.eliminar(id));

      const alerta = await this.alertController.create({
        header: 'Sucursal eliminada',
        message: 'La sucursal fue eliminada correctamente.',
        buttons: ['Aceptar']
      });

      await alerta.present();
      await alerta.onDidDismiss();

      await this.cargarDatos();
    } catch (error) {
      console.error('Error al eliminar la sucursal:', error);

      const alerta = await this.alertController.create({
        header: 'Error',
        message: 'No fue posible eliminar la sucursal. Revisa la conexión, los permisos de eliminación en Directus y las relaciones del registro.',
        buttons: ['Aceptar']
      });

      await alerta.present();
    }
  }

  async cargarTotal(): Promise<void> {
    try {
      this.total = await firstValueFrom(this.sucursalesService.total(this.busqueda, this.filtroGrupo));
    } catch (error) {
      console.error(
        'Error al obtener el total de sucursales:',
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
    await this.cargarSucursales();
  }

  async cambiarPagina(
    pagina: number
  ): Promise<void> {
    this.paginaActual = pagina;
    await this.cargarSucursales();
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
