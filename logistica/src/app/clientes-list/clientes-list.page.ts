import { Router } from '@angular/router';
import * as apariencia from '../services/apariencia';
import { FILTROS_CLIENTES } from '../services/filtros-listas';
import { AuthService } from '../services/auth';
import { Component, OnInit } from '@angular/core';
import { AlertController, ModalController } from '@ionic/angular';
import { firstValueFrom } from 'rxjs';
import { ClientesService } from '../services/clientes';
import { ClientesFormPage } from '../clientes-form/clientes-form.page';

// Registro tal como llega de Directus (incluye relaciones expandidas).
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Cliente = any;

@Component({
  selector: 'app-clientes-list',
  templateUrl: './clientes-list.page.html',
  styleUrls: ['./clientes-list.page.scss'],
  standalone: false,
})
export class ClientesListPage implements OnInit {
  total: number = 0;
  paginaActual: number = 1;
  porPagina: number = 5;
  busqueda: string = '';
  cargando: boolean = true;
  // Campos del listado, con los nombres de las relaciones para la tarjeta.
  campos: string = '*';
  ap = apariencia;

  // Filtro rápido (segmentos de arriba).
  grupos = FILTROS_CLIENTES;
  grupoActual: string = 'todos';

  private get filtroGrupo(): object | null {
    return this.grupos.find(g => g.clave === this.grupoActual)?.filtro ?? null;
  }

  async cambiarGrupo(event: CustomEvent<{ value?: string | number | null }>): Promise<void> {
    this.grupoActual = String(event.detail.value ?? 'todos');
    this.paginaActual = 1;
    await this.cargarDatos();
  }

  titulo: string = 'Clientes';

  clientes: Cliente[] = [];

  constructor(
    private modalController: ModalController,
    private alertController: AlertController,
    private clientesService: ClientesService,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    void this.cargarDatos();
  }

  async cargarClientes(): Promise<void> {
    try {
      this.clientes = await firstValueFrom(this.clientesService.listado<Cliente>(this.paginaActual, this.porPagina, this.busqueda, this.campos, this.filtroGrupo));
    } catch (error) {
      console.error('Error al cargar los clientes:', error);
    } finally {
      this.cargando = false;
    }
  }

  async nuevoCliente(): Promise<void> {
    const modal = await this.modalController.create({
      component: ClientesFormPage,
      breakpoints: [0, 1],
      initialBreakpoint: 1
    });

    await modal.present();

    const { data } = await modal.onDidDismiss();

    if (data?.guardado) {
      await this.cargarDatos();
    }
  }

  async editarCliente(id: number): Promise<void> {
    const modal = await this.modalController.create({
      component: ClientesFormPage,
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
      header: 'Eliminar cliente',
      message: `¿Estás seguro de eliminar el cliente "${nombre}"?`,
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Eliminar',
          role: 'destructive',
          handler: () => {
            void this.eliminarCliente(id);
          }
        }
      ]
    });

    await alerta.present();
  }

  async eliminarCliente(id: number): Promise<void> {
    try {
      await firstValueFrom(this.clientesService.eliminar(id));

      const alerta = await this.alertController.create({
        header: 'Cliente eliminado',
        message: 'El cliente fue eliminado correctamente.',
        buttons: ['Aceptar']
      });

      await alerta.present();
      await alerta.onDidDismiss();

      await this.cargarDatos();
    } catch (error) {
      console.error('Error al eliminar el cliente:', error);

      const alerta = await this.alertController.create({
        header: 'Error',
        message: 'No fue posible eliminar el cliente. Revisa la conexión, los permisos de eliminación en Directus y las relaciones del registro.',
        buttons: ['Aceptar']
      });

      await alerta.present();
    }
  }

  async cargarTotal(): Promise<void> {
    try {
      this.total = await firstValueFrom(this.clientesService.total(this.busqueda, this.filtroGrupo));
    } catch (error) {
      console.error(
        'Error al obtener el total de clientes:',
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
    await this.cargarClientes();
  }

  async cambiarPagina(
    pagina: number
  ): Promise<void> {
    this.paginaActual = pagina;
    await this.cargarClientes();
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
