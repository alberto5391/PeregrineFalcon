import { Router } from '@angular/router';
import * as apariencia from '../services/apariencia';
import { FILTROS_DIRECCIONES } from '../services/filtros-listas';
import { AuthService } from '../services/auth';
import { Component, OnInit } from '@angular/core';
import { AlertController, ModalController } from '@ionic/angular';
import { firstValueFrom } from 'rxjs';
import { DireccionclienteService } from '../services/direccioncliente';
import { DireccionclienteFormPage } from '../direccioncliente-form/direccioncliente-form.page';

// Registro tal como llega de Directus (incluye relaciones expandidas).
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type DireccionCliente = any;

@Component({
  selector: 'app-direccioncliente-list',
  templateUrl: './direccioncliente-list.page.html',
  styleUrls: ['./direccioncliente-list.page.scss'],
  standalone: false,
})
export class DireccionclienteListPage implements OnInit {
  total: number = 0;
  paginaActual: number = 1;
  porPagina: number = 5;
  busqueda: string = '';
  cargando: boolean = true;
  // Campos del listado, con los nombres de las relaciones para la tarjeta.
  campos: string = '*,fkcli.clinombre,fkcli.cliapepat,fkmunicipio.munnombre,fkmunicipio.fkestado.estadonombre';
  ap = apariencia;

  // Filtro rápido (segmentos de arriba).
  grupos = FILTROS_DIRECCIONES;
  grupoActual: string = 'todos';

  private get filtroGrupo(): object | null {
    return this.grupos.find(g => g.clave === this.grupoActual)?.filtro ?? null;
  }

  async cambiarGrupo(event: CustomEvent<{ value?: string | number | null }>): Promise<void> {
    this.grupoActual = String(event.detail.value ?? 'todos');
    this.paginaActual = 1;
    await this.cargarDatos();
  }

  // Texto de búsqueda para abrir la dirección en Google Maps.
  mapa(d: DireccionCliente): string {
    return encodeURIComponent([
      `${d.calle} ${d.numex}`, d.colonia, d.codigopostal,
      d.fkmunicipio?.munnombre, d.fkmunicipio?.fkestado?.estadonombre, 'México'
    ].filter(Boolean).join(', '));
  }

  titulo: string = 'Direcciones';
  
  direcciones: DireccionCliente[] = [];
  
  constructor(
    private modalController: ModalController,
    private alertController: AlertController,
    private direccionclienteService: DireccionclienteService,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    void this.cargarDatos();
  }
  
  async cargarDirecciones(): Promise<void> {
    try {
      this.direcciones = await firstValueFrom(this.direccionclienteService.listado<DireccionCliente>(this.paginaActual, this.porPagina, this.busqueda, this.campos, this.filtroGrupo));
    } catch (error) {
      console.error('Error al cargar las direcciones:', error);
    } finally {
      this.cargando = false;
    }
  }

  async nuevaDireccion(): Promise<void> {
    const modal = await this.modalController.create({
      component: DireccionclienteFormPage,
      breakpoints: [0, 1],
      initialBreakpoint: 1
    });

    await modal.present();

    const { data } = await modal.onDidDismiss();

    if (data?.guardado) {
      await this.cargarDatos();
    }
  }

  async editarDireccion(id: number): Promise<void> {
    const modal = await this.modalController.create({
      component: DireccionclienteFormPage,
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

  async confirmarEliminar(id: number, nombre: string): Promise<void> {
    const alerta = await this.alertController.create({
      header: 'Eliminar dirección',
      message: `¿Estás seguro de eliminar la dirección "${nombre}"?`,
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Eliminar',
          role: 'destructive',
          handler: () => {
            void this.eliminarDireccion(id);
          }
        }
      ]
    });

    await alerta.present();
  }

  async eliminarDireccion(id: number): Promise<void> {
    try {
      await firstValueFrom(this.direccionclienteService.eliminar(id));

      const alerta = await this.alertController.create({
        header: 'Dirección eliminada',
        message: 'La dirección fue eliminada correctamente.',
        buttons: ['Aceptar']
      });

      await alerta.present();
      await alerta.onDidDismiss();

      await this.cargarDatos();
    } catch (error) {
      console.error('Error al eliminar la dirección:', error);

      const alerta = await this.alertController.create({
        header: 'Error',
        message: 'No fue posible eliminar la dirección. Revisa la conexión, los permisos de eliminación en Directus y las relaciones del registro.',
        buttons: ['Aceptar']
      });

      await alerta.present();
    }
  }

  async cargarTotal(): Promise<void> {
    try {
      this.total = await firstValueFrom(this.direccionclienteService.total(this.busqueda, this.filtroGrupo));
    } catch (error) {
      console.error(
        'Error al obtener el total de direccioncliente:',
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
    await this.cargarDirecciones();
  }

  async cambiarPagina(
    pagina: number
  ): Promise<void> {
    this.paginaActual = pagina;
    await this.cargarDirecciones();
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
