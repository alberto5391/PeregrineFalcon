import { Router } from '@angular/router';
import * as apariencia from '../services/apariencia';
import { AuthService } from '../services/auth';
import { Component, OnInit } from '@angular/core';
import { AlertController, ModalController } from '@ionic/angular';
import { firstValueFrom } from 'rxjs';
import { EstadosService } from '../services/estados';
import { EstadosFormPage } from '../estados-form/estados-form.page';

// Registro tal como llega de Directus (incluye relaciones expandidas).
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Estado = any;

@Component({
  selector: 'app-estados-list',
  templateUrl: './estados-list.page.html',
  styleUrls: ['./estados-list.page.scss'],
  standalone: false,
})
export class EstadosListPage implements OnInit {
  total: number = 0;
  paginaActual: number = 1;
  porPagina: number = 5;
  busqueda: string = '';
  cargando: boolean = true;
  // Campos del listado, con los nombres de las relaciones para la tarjeta.
  campos: string = '*';
  ap = apariencia;

  // Municipios registrados por estado (una sola consulta agrupada).
  municipiosPorEstado: Record<number, number> = {};

  private async contarMunicipios(): Promise<void> {
    try {
      const r = await this.auth.cliente.get<{ data: { fkestado: number; count: number | string }[] }>('/items/municipios', {
        params: { 'aggregate[count]': '*', 'groupBy[]': 'fkestado' }
      });
      const conteo: Record<number, number> = {};
      r.data.data.forEach(g => conteo[g.fkestado] = Number(g.count));
      this.municipiosPorEstado = conteo;
    } catch {
      this.municipiosPorEstado = {};
    }
  }

  titulo: string = 'Estados';
  
  estados: Estado[] = [];
  
  constructor(
    private modalController: ModalController,
    private alertController: AlertController,
    private estadosService: EstadosService,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    void this.cargarDatos();
  }
  
  async cargarEstados(): Promise<void> {
    try {
      this.estados = await firstValueFrom(this.estadosService.listado<Estado>(this.paginaActual, this.porPagina, this.busqueda, this.campos));
      void this.contarMunicipios();
    } catch (error) {
      console.error('Error al cargar los estados:', error);
    } finally {
      this.cargando = false;
    }
  }

  async nuevoEstado(): Promise<void> {
    const modal = await this.modalController.create({
      component: EstadosFormPage,
      breakpoints: [0, 1],
      initialBreakpoint: 1
    });

    await modal.present();

    const { data } = await modal.onDidDismiss();

    if (data?.guardado) {
      await this.cargarDatos();
    }
  }

  async editarEstado(id: number): Promise<void> {
    const modal = await this.modalController.create({
      component: EstadosFormPage,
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
      header: 'Eliminar estado',
      message: `¿Estás seguro de eliminar el estado "${nombre}"?`,
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Eliminar',
          role: 'destructive',
          handler: () => {
            void this.eliminarEstado(id);
          }
        }
      ]
    });

    await alerta.present();
  }

  async eliminarEstado(id: number): Promise<void> {
    try {
      await firstValueFrom(this.estadosService.eliminar(id));

      const alerta = await this.alertController.create({
        header: 'Estado eliminado',
        message: 'El estado fue eliminado correctamente.',
        buttons: ['Aceptar']
      });

      await alerta.present();
      await alerta.onDidDismiss();

      await this.cargarDatos();
    } catch (error) {
      console.error('Error al eliminar el estado:', error);

      const alerta = await this.alertController.create({
        header: 'Error',
        message: 'No fue posible eliminar el estado. Revisa la conexión, los permisos de eliminación en Directus y las relaciones del registro.',
        buttons: ['Aceptar']
      });

      await alerta.present();
    }
  }

  async cargarTotal(): Promise<void> {
    try {
      this.total = await firstValueFrom(this.estadosService.total(this.busqueda));
    } catch (error) {
      console.error(
        'Error al obtener el total de estados:',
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
    await this.cargarEstados();
  }

  async cambiarPagina(
    pagina: number
  ): Promise<void> {
    this.paginaActual = pagina;
    await this.cargarEstados();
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
