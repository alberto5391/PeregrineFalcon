import { Router } from '@angular/router';
import * as apariencia from '../services/apariencia';
import { FiltroLista } from '../services/filtros-listas';
import { AuthService } from '../services/auth';
import { Component, OnInit } from '@angular/core';
import { AlertController, ModalController } from '@ionic/angular';
import { firstValueFrom } from 'rxjs';
import { MunicipiosService } from '../services/municipios';
import { MunicipiosFormPage } from '../municipios-form/municipios-form.page';

// Registro tal como llega de Directus (incluye relaciones expandidas).
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Municipio = any;

@Component({
  selector: 'app-municipios-list',
  templateUrl: './municipios-list.page.html',
  styleUrls: ['./municipios-list.page.scss'],
  standalone: false,
})
export class MunicipiosListPage implements OnInit {
  total: number = 0;
  paginaActual: number = 1;
  porPagina: number = 5;
  busqueda: string = '';
  cargando: boolean = true;
  // Campos del listado, con los nombres de las relaciones para la tarjeta.
  campos: string = '*,fkestado.estadonombre';
  ap = apariencia;

  // Filtro rápido por estado: "Todos" + un segmento por cada estado registrado.
  grupos: FiltroLista[] = [{ clave: 'todos', texto: 'Todos', icono: 'apps-outline', filtro: null }];
  grupoActual: string = 'todos';

  private async cargarEstados(): Promise<void> {
    try {
      const r = await this.auth.cliente.get<{ data: { idestado: number; estadonombre: string }[] }>('/items/estados', {
        params: { fields: 'idestado,estadonombre', sort: 'estadonombre', limit: -1 }
      });
      this.grupos = [this.grupos[0], ...r.data.data.map(e => ({
        clave: String(e.idestado), texto: e.estadonombre, icono: 'map-outline',
        filtro: { fkestado: { _eq: e.idestado } }
      }))];
    } catch (error) {
      console.error('Error al cargar los estados para el filtro:', error);
    }
  }

  private get filtroGrupo(): object | null {
    return this.grupos.find(g => g.clave === this.grupoActual)?.filtro ?? null;
  }

  async cambiarGrupo(event: CustomEvent<{ value?: string | number | null }>): Promise<void> {
    this.grupoActual = String(event.detail.value ?? 'todos');
    this.paginaActual = 1;
    await this.cargarDatos();
  }

  titulo: string = 'Municipios';
  
  municipios: Municipio[] = [];
  
  constructor(
    private modalController: ModalController,
    private alertController: AlertController,
    private municipiosService: MunicipiosService,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    void this.cargarEstados();
    void this.cargarDatos();
  }
  
  async cargarMunicipios(): Promise<void> {
    try {
      this.municipios = await firstValueFrom(this.municipiosService.listado<Municipio>(this.paginaActual, this.porPagina, this.busqueda, this.campos, this.filtroGrupo));
    } catch (error) {
      console.error('Error al cargar los municipios:', error);
    } finally {
      this.cargando = false;
    }
  }

  async nuevoMunicipio(): Promise<void> {
    const modal = await this.modalController.create({
      component: MunicipiosFormPage,
      breakpoints: [0, 1],
      initialBreakpoint: 1
    });

    await modal.present();

    const { data } = await modal.onDidDismiss();

    if (data?.guardado) {
      await this.cargarDatos();
    }
  }

  async editarMunicipio(id: number): Promise<void> {
    const modal = await this.modalController.create({
      component: MunicipiosFormPage,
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
      header: 'Eliminar municipio',
      message: `¿Estás seguro de eliminar el municipio "${nombre}"?`,
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Eliminar',
          role: 'destructive',
          handler: () => {
            void this.eliminarMunicipio(id);
          }
        }
      ]
    });

    await alerta.present();
  }

  async eliminarMunicipio(id: number): Promise<void> {
    try {
      await firstValueFrom(this.municipiosService.eliminar(id));

      const alerta = await this.alertController.create({
        header: 'Municipio eliminado',
        message: 'El municipio fue eliminado correctamente.',
        buttons: ['Aceptar']
      });

      await alerta.present();
      await alerta.onDidDismiss();

      await this.cargarDatos();
    } catch (error) {
      console.error('Error al eliminar el municipio:', error);

      const alerta = await this.alertController.create({
        header: 'Error',
        message: 'No fue posible eliminar el municipio. Revisa la conexión, los permisos de eliminación en Directus y las relaciones del registro.',
        buttons: ['Aceptar']
      });

      await alerta.present();
    }
  }

  async cargarTotal(): Promise<void> {
    try {
      this.total = await firstValueFrom(this.municipiosService.total(this.busqueda, this.filtroGrupo));
    } catch (error) {
      console.error(
        'Error al obtener el total de municipios:',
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
    await this.cargarMunicipios();
  }

  async cambiarPagina(
    pagina: number
  ): Promise<void> {
    this.paginaActual = pagina;
    await this.cargarMunicipios();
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
