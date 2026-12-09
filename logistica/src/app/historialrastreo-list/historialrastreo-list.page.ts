import { Router } from '@angular/router';
import * as apariencia from '../services/apariencia';
import { FILTROS_HISTORIAL } from '../services/filtros-listas';
import { AuthService } from '../services/auth';
import { Component, OnInit } from '@angular/core';
import { AlertController, ModalController } from '@ionic/angular';
import { firstValueFrom } from 'rxjs';
import { HistorialrastreoService } from '../services/historialrastreo';
import { HistorialrastreoFormPage } from '../historialrastreo-form/historialrastreo-form.page';

// Registro tal como llega de Directus (incluye relaciones expandidas).
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type HistorialRastreo = any;

@Component({
  selector: 'app-historialrastreo-list',
  templateUrl: './historialrastreo-list.page.html',
  styleUrls: ['./historialrastreo-list.page.scss'],
  standalone: false,
})
export class HistorialrastreoListPage implements OnInit {
  total: number = 0;
  paginaActual: number = 1;
  porPagina: number = 5;
  busqueda: string = '';
  cargando: boolean = true;
  // Campos del listado, con los nombres de las relaciones para la tarjeta.
  campos: string = '*,fkenvio.numeroguia,fksucursal.nombresucursal';
  ap = apariencia;

  // Filtro rápido (segmentos de arriba).
  grupos = FILTROS_HISTORIAL;
  grupoActual: string = 'todos';

  private get filtroGrupo(): object | null {
    return this.grupos.find(g => g.clave === this.grupoActual)?.filtro ?? null;
  }

  async cambiarGrupo(event: CustomEvent<{ value?: string | number | null }>): Promise<void> {
    this.grupoActual = String(event.detail.value ?? 'todos');
    this.paginaActual = 1;
    await this.cargarDatos();
  }

  titulo: string = 'Historial de rastreo';

  historialrastreos: HistorialRastreo[] = [];

  constructor(
    private modalController: ModalController,
    private alertController: AlertController,
    private historialrastreoService: HistorialrastreoService,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    void this.cargarDatos();
  }

  async cargarHistorialRastreos(): Promise<void> {
    try {
      this.historialrastreos = await firstValueFrom(this.historialrastreoService.listado<HistorialRastreo>(this.paginaActual, this.porPagina, this.busqueda, this.campos, this.filtroGrupo));
    } catch (error) {
      console.error('Error al cargar historial de rastreo:', error);
    } finally {
      this.cargando = false;
    }
  }

  getKeys(obj: any): string[] {
    return Object.keys(obj).filter(key => key !== 'idhistorial');
  }

  async nuevoHistorial(): Promise<void> {
    const modal = await this.modalController.create({
      component: HistorialrastreoFormPage,
      breakpoints: [0, 1],
      initialBreakpoint: 1
    });

    await modal.present();

    const { data } = await modal.onDidDismiss();

    if (data?.guardado) {
      await this.cargarDatos();
    }
  }

  async editarHistorial(id: number | undefined): Promise<void> {
    if (id === undefined) {
      return;
    }

    const modal = await this.modalController.create({
      component: HistorialrastreoFormPage,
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
      header: 'Eliminar evento de rastreo',
      message: `¿Estás seguro de eliminar el evento de rastreo "${nombre}"?`,
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Eliminar',
          role: 'destructive',
          handler: () => {
            void this.eliminarHistorial(id);
          }
        }
      ]
    });

    await alerta.present();
  }

  async eliminarHistorial(id: number): Promise<void> {
    try {
      await firstValueFrom(this.historialrastreoService.eliminar(id));

      const alerta = await this.alertController.create({
        header: 'Evento de rastreo eliminado',
        message: 'El evento de rastreo fue eliminado correctamente.',
        buttons: ['Aceptar']
      });

      await alerta.present();
      await alerta.onDidDismiss();

      await this.cargarDatos();
    } catch (error) {
      console.error('Error al eliminar el evento de rastreo:', error);

      const alerta = await this.alertController.create({
        header: 'Error',
        message: 'No fue posible eliminar el evento de rastreo. Revisa la conexión, los permisos de eliminación en Directus y las relaciones del registro.',
        buttons: ['Aceptar']
      });

      await alerta.present();
    }
  }

  async cargarTotal(): Promise<void> {
    try {
      this.total = await firstValueFrom(this.historialrastreoService.total(this.busqueda, this.filtroGrupo));
    } catch (error) {
      console.error(
        'Error al obtener el total de historialrastreo:',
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
    await this.cargarHistorialRastreos();
  }

  async cambiarPagina(
    pagina: number
  ): Promise<void> {
    this.paginaActual = pagina;
    await this.cargarHistorialRastreos();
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
