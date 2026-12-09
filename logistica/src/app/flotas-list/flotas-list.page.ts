import { Router } from '@angular/router';
import { AuthService } from '../services/auth';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { AlertController, ModalController } from '@ionic/angular';
import { firstValueFrom } from 'rxjs';
import { FlotasService } from '../services/flotas';
import { FlotasFormPage } from '../flotas-form/flotas-form.page';
import { ImagenesService } from '../services/imagenes';
import { GRUPOS_FLOTA, colorEstadoFlota, iconoVehiculo } from '../services/estados-flota';

interface Flota {
  idvehiculo: number;
  VIN: string;
  placa: string;
  marca: string;
  modelo: number;
  kmactual: number;
  tipo_vehiculo: string;
  capacidadkg: number;
  estado_flota: string;
  fechaactualizada: string;
  imagen: string | null;
}

@Component({
  selector: 'app-flotas-list',
  templateUrl: './flotas-list.page.html',
  styleUrls: ['./flotas-list.page.scss'],
  standalone: false,
})
export class FlotasListPage implements OnInit, OnDestroy {
  total: number = 0;
  paginaActual: number = 1;
  porPagina: number = 5;
  busqueda: string = '';
  cargando: boolean = true;

  titulo: string = 'Vehículos';

  flotas: Flota[] = [];

  // Filtro rápido por grupo de estados y apariencia de cada tarjeta.
  grupos = GRUPOS_FLOTA;
  grupoActual: string = 'todos';
  colorEstado = colorEstadoFlota;
  iconoVehiculo = iconoVehiculo;

  // Miniaturas de las fotos (object URLs) por id de vehículo.
  miniaturas: Record<number, string> = {};

  constructor(
    private modalController: ModalController,
    private alertController: AlertController,
    private flotasService: FlotasService,
    private imagenesService: ImagenesService,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    void this.cargarDatos();
  }

  ngOnDestroy(): void {
    this.liberarMiniaturas();
  }

  private get estadosFiltro(): readonly string[] {
    return this.grupos.find(g => g.clave === this.grupoActual)?.estados ?? [];
  }

  async cambiarGrupo(event: CustomEvent<{ value?: string | number | null }>): Promise<void> {
    this.grupoActual = String(event.detail.value ?? 'todos');
    this.paginaActual = 1;
    await this.cargarDatos();
  }

  async cargarFlotas(): Promise<void> {
    try {
      this.flotas = await firstValueFrom(this.flotasService.listado<Flota>(this.paginaActual, this.porPagina, this.busqueda, this.estadosFiltro));
      void this.cargarMiniaturas();
    } catch (error) {
      console.error('Error al cargar las flotas:', error);
    } finally {
      this.cargando = false;
    }
  }

  // Descarga miniaturas de 112 px solo de los vehículos con foto en esta página.
  private async cargarMiniaturas(): Promise<void> {
    this.liberarMiniaturas();
    await Promise.all(this.flotas.filter(f => f.imagen).map(async (flota) => {
      try {
        const blob = await this.imagenesService.obtener(flota.imagen!, 112);
        this.miniaturas[flota.idvehiculo] = URL.createObjectURL(blob);
      } catch {
        // Sin miniatura: la tarjeta muestra el icono del tipo de vehículo.
      }
    }));
  }

  private liberarMiniaturas(): void {
    Object.values(this.miniaturas).forEach(url => URL.revokeObjectURL(url));
    this.miniaturas = {};
  }

  async nuevoVehiculo(): Promise<void> {
    const modal = await this.modalController.create({
      component: FlotasFormPage,
      breakpoints: [0, 1],
      initialBreakpoint: 1
    });

    await modal.present();

    const { data } = await modal.onDidDismiss();

    if (data?.guardado) {
      await this.cargarDatos();
    }
  }

  async editarVehiculo(id: number): Promise<void> {
    const modal = await this.modalController.create({
      component: FlotasFormPage,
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
      header: 'Eliminar vehículo',
      message: `¿Estás seguro de eliminar el vehículo "${nombre}"?`,
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Eliminar',
          role: 'destructive',
          handler: () => {
            void this.eliminarVehiculo(id);
          }
        }
      ]
    });

    await alerta.present();
  }

  async eliminarVehiculo(id: number): Promise<void> {
    try {
      await firstValueFrom(this.flotasService.eliminar(id));

      const alerta = await this.alertController.create({
        header: 'Vehículo eliminado',
        message: 'El vehículo fue eliminado correctamente.',
        buttons: ['Aceptar']
      });

      await alerta.present();
      await alerta.onDidDismiss();

      await this.cargarDatos();
    } catch (error) {
      console.error('Error al eliminar el vehículo:', error);

      const alerta = await this.alertController.create({
        header: 'Error',
        message: 'No fue posible eliminar el vehículo. Revisa la conexión, los permisos de eliminación en Directus y las relaciones del registro.',
        buttons: ['Aceptar']
      });

      await alerta.present();
    }
  }

  async cargarTotal(): Promise<void> {
    try {
      this.total = await firstValueFrom(this.flotasService.total(this.busqueda, this.estadosFiltro));
    } catch (error) {
      console.error(
        'Error al obtener el total de flotas:',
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
    await this.cargarFlotas();
  }

  async cambiarPagina(
    pagina: number
  ): Promise<void> {
    this.paginaActual = pagina;
    await this.cargarFlotas();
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
