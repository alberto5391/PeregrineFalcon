import { Router } from '@angular/router';
import * as apariencia from '../services/apariencia';
import { FILTROS_INVENTARIO } from '../services/filtros-listas';
import { AuthService } from '../services/auth';
import { Component, OnInit } from '@angular/core';
import { AlertController, ModalController } from '@ionic/angular';
import { firstValueFrom } from 'rxjs';
import { TbinventarioalmacenService } from '../services/tbinventarioalmacen';
import { TbinventarioalmacenFormPage } from '../tbinventarioalmacen-form/tbinventarioalmacen-form.page';

// Registro tal como llega de Directus (incluye relaciones expandidas).
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type TbInventarioAlmacen = any;

@Component({
  selector: 'app-tbinventarioalmacen-list',
  templateUrl: './tbinventarioalmacen-list.page.html',
  styleUrls: ['./tbinventarioalmacen-list.page.scss'],
  standalone: false,
})
export class TbinventarioalmacenListPage implements OnInit {
  total: number = 0;
  paginaActual: number = 1;
  porPagina: number = 5;
  busqueda: string = '';
  cargando: boolean = true;
  // Campos del listado, con los nombres de las relaciones para la tarjeta.
  campos: string = '*,fkenvio.numeroguia,fksucursal.nombresucursal';
  ap = apariencia;

  // Filtro rápido (segmentos de arriba).
  grupos = FILTROS_INVENTARIO;
  grupoActual: string = 'todos';

  private get filtroGrupo(): object | null {
    return this.grupos.find(g => g.clave === this.grupoActual)?.filtro ?? null;
  }

  async cambiarGrupo(event: CustomEvent<{ value?: string | number | null }>): Promise<void> {
    this.grupoActual = String(event.detail.value ?? 'todos');
    this.paginaActual = 1;
    await this.cargarDatos();
  }

  titulo: string = 'Inventario de almacén';

  inventarios: TbInventarioAlmacen[] = [];

  constructor(
    private modalController: ModalController,
    private alertController: AlertController,
    private tbinventarioalmacenService: TbinventarioalmacenService,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    void this.cargarDatos();
  }

  async cargarInventarios(): Promise<void> {
    try {
      this.inventarios = await firstValueFrom(this.tbinventarioalmacenService.listado<TbInventarioAlmacen>(this.paginaActual, this.porPagina, this.busqueda, this.campos, this.filtroGrupo));
    } catch (error) {
      console.error('Error al cargar inventarios:', error);
    } finally {
      this.cargando = false;
    }
  }

  getKeys(obj: any): string[] {
    return Object.keys(obj).filter(key => key !== 'idinventario');
  }

  async nuevoInventario(): Promise<void> {
    const modal = await this.modalController.create({
      component: TbinventarioalmacenFormPage,
      breakpoints: [0, 1],
      initialBreakpoint: 1
    });

    await modal.present();

    const { data } = await modal.onDidDismiss();

    if (data?.guardado) {
      await this.cargarDatos();
    }
  }

  async editarInventario(id: number | undefined): Promise<void> {
    if (id === undefined) {
      return;
    }

    const modal = await this.modalController.create({
      component: TbinventarioalmacenFormPage,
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
      header: 'Eliminar registro de inventario',
      message: `¿Estás seguro de eliminar el registro de inventario "${nombre}"?`,
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Eliminar',
          role: 'destructive',
          handler: () => {
            void this.eliminarInventario(id);
          }
        }
      ]
    });

    await alerta.present();
  }

  async eliminarInventario(id: number): Promise<void> {
    try {
      await firstValueFrom(this.tbinventarioalmacenService.eliminar(id));

      const alerta = await this.alertController.create({
        header: 'Registro de inventario eliminado',
        message: 'El registro de inventario fue eliminado correctamente.',
        buttons: ['Aceptar']
      });

      await alerta.present();
      await alerta.onDidDismiss();

      await this.cargarDatos();
    } catch (error) {
      console.error('Error al eliminar el registro de inventario:', error);

      const alerta = await this.alertController.create({
        header: 'Error',
        message: 'No fue posible eliminar el registro de inventario. Revisa la conexión, los permisos de eliminación en Directus y las relaciones del registro.',
        buttons: ['Aceptar']
      });

      await alerta.present();
    }
  }

  async cargarTotal(): Promise<void> {
    try {
      this.total = await firstValueFrom(this.tbinventarioalmacenService.total(this.busqueda, this.filtroGrupo));
    } catch (error) {
      console.error(
        'Error al obtener el total de tbinventarioalmacen:',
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
    await this.cargarInventarios();
  }

  async cambiarPagina(
    pagina: number
  ): Promise<void> {
    this.paginaActual = pagina;
    await this.cargarInventarios();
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
