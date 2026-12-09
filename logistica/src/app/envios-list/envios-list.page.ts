import { Router } from '@angular/router';
import { AuthService } from '../services/auth';
import { Component, OnInit } from '@angular/core';
import { AlertController, ModalController } from '@ionic/angular';
import { firstValueFrom } from 'rxjs';
import { EnviosService, decimales, pesoTotal } from '../services/envios';
import { EnviosFormPage } from '../envios-form/envios-form.page';
import { GRUPOS_ESTADO, colorEstadoEnvio } from '../services/estados-envio';

interface Envio {
  idenvio: number;
  numeroguia: string;
  categoria_paquete: string;
  tipo_cuidado: string;
  estado_actual: string;
  costoenvio: string;
  fechadeenvio: string;
  fkcliente: { clinombre: string; cliapepat: string } | null;
  paquetes?: { idpaquete: number; pesokg: string }[];
}

@Component({
  selector: 'app-envios-list',
  templateUrl: './envios-list.page.html',
  styleUrls: ['./envios-list.page.scss'],
  standalone: false,
})
export class EnviosListPage implements OnInit {
  total: number = 0;
  paginaActual: number = 1;
  porPagina: number = 5;
  busqueda: string = '';
  cargando: boolean = true;

  titulo: string = 'Envíos';

  envios: Envio[] = [];
  // Manual 19: total de peso calculado desde los paquetes del envío.
  decimales = decimales; pesoTotal = pesoTotal;

  // Filtro rápido por grupo de estados.
  grupos = GRUPOS_ESTADO;
  grupoActual: string = 'todos';
  colorEstado = colorEstadoEnvio;

  private get estadosFiltro(): readonly string[] {
    return this.grupos.find(g => g.clave === this.grupoActual)?.estados ?? [];
  }

  async cambiarGrupo(event: CustomEvent<{ value?: string | number | null }>): Promise<void> {
    this.grupoActual = String(event.detail.value ?? 'todos');
    this.paginaActual = 1;
    await this.cargarDatos();
  }

  nombreCliente(envio: Envio): string {
    return envio.fkcliente ? `${envio.fkcliente.clinombre} ${envio.fkcliente.cliapepat}` : 'Sin cliente';
  }
  constructor(
    private modalController: ModalController,
    private alertController: AlertController,
    private enviosService: EnviosService,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    void this.cargarDatos();
  }
  
  async cargarEnvios(): Promise<void> {
    try {
      this.envios = await firstValueFrom(this.enviosService.listado<Envio>(this.paginaActual, this.porPagina, this.busqueda, this.estadosFiltro));
    } catch (error) {
      console.error('Error al cargar los envíos:', error);
    } finally {
      this.cargando = false;
    }
  }

  async nuevoEnvio(): Promise<void> {
    const modal = await this.modalController.create({
      component: EnviosFormPage,
      breakpoints: [0, 1],
      initialBreakpoint: 1
    });

    await modal.present();

    const { data } = await modal.onDidDismiss();

    if (data?.guardado) {
      await this.cargarDatos();
    }
  }

  async editarEnvio(id: number): Promise<void> {
    const modal = await this.modalController.create({
      component: EnviosFormPage,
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
      header: 'Eliminar envío',
      message: `¿Estás seguro de eliminar el envío "${nombre}"?`,
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Eliminar',
          role: 'destructive',
          handler: () => {
            void this.eliminarEnvio(id);
          }
        }
      ]
    });

    await alerta.present();
  }

  async eliminarEnvio(id: number): Promise<void> {
    try {
      await firstValueFrom(this.enviosService.eliminar(id));

      const alerta = await this.alertController.create({
        header: 'Envío eliminado',
        message: 'El envío fue eliminado correctamente.',
        buttons: ['Aceptar']
      });

      await alerta.present();
      await alerta.onDidDismiss();

      await this.cargarDatos();
    } catch (error) {
      console.error('Error al eliminar el envío:', error);

      const alerta = await this.alertController.create({
        header: 'Error',
        message: 'No fue posible eliminar el envío. Revisa la conexión, los permisos de eliminación en Directus y las relaciones del registro.',
        buttons: ['Aceptar']
      });

      await alerta.present();
    }
  }

  async cargarTotal(): Promise<void> {
    try {
      this.total = await firstValueFrom(this.enviosService.total(this.busqueda, this.estadosFiltro));
    } catch (error) {
      console.error(
        'Error al obtener el total de envios:',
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
    await this.cargarEnvios();
  }

  async cambiarPagina(
    pagina: number
  ): Promise<void> {
    this.paginaActual = pagina;
    await this.cargarEnvios();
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
