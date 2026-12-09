import { Router } from '@angular/router';
import { ImagenesService } from '../services/imagenes';
import * as apariencia from '../services/apariencia';
import { FILTROS_CHOFERES } from '../services/filtros-listas';
import { AuthService } from '../services/auth';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { AlertController, ModalController } from '@ionic/angular';
import { firstValueFrom } from 'rxjs';
import { ChoferesService } from '../services/choferes';
import { ChoferesFormPage } from '../choferes-form/choferes-form.page';

// Registro tal como llega de Directus (incluye relaciones expandidas).
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Chofer = any;

@Component({
  selector: 'app-choferes-list',
  templateUrl: './choferes-list.page.html',
  styleUrls: ['./choferes-list.page.scss'],
  standalone: false,
})
export class ChoferesListPage implements OnInit, OnDestroy {
  total: number = 0;
  paginaActual: number = 1;
  porPagina: number = 5;
  busqueda: string = '';
  cargando: boolean = true;
  // Campos del listado, con los nombres de las relaciones para la tarjeta.
  campos: string = '*,vehiculos.flotas_id.placa';
  ap = apariencia;

  // Filtro rápido (segmentos de arriba).
  grupos = FILTROS_CHOFERES;
  grupoActual: string = 'todos';

  private get filtroGrupo(): object | null {
    return this.grupos.find(g => g.clave === this.grupoActual)?.filtro ?? null;
  }

  async cambiarGrupo(event: CustomEvent<{ value?: string | number | null }>): Promise<void> {
    this.grupoActual = String(event.detail.value ?? 'todos');
    this.paginaActual = 1;
    await this.cargarDatos();
  }

  // Fotos en miniatura (object URLs) por id de chofer.
  miniaturas: Record<number, string> = {};

  ngOnDestroy(): void {
    this.liberarMiniaturas();
  }

  placas(c: Chofer): string {
    return (c.vehiculos ?? []).map((v: any) => v.flotas_id?.placa).filter(Boolean).join(', ');
  }

  private async cargarMiniaturas(): Promise<void> {
    this.liberarMiniaturas();
    await Promise.all(this.choferes.filter(c => c.imagen).map(async (c) => {
      try {
        const blob = await this.imagenesService.obtener(c.imagen, 112);
        this.miniaturas[c.idchofer] = URL.createObjectURL(blob);
      } catch {
        // Sin foto: se muestran las iniciales.
      }
    }));
  }

  private liberarMiniaturas(): void {
    Object.values(this.miniaturas).forEach(url => URL.revokeObjectURL(url));
    this.miniaturas = {};
  }

  titulo: string = 'Choferes';
  
  choferes: Chofer[] = [];
  
  constructor(
    private modalController: ModalController,
    private alertController: AlertController,
    private choferesService: ChoferesService,
    private imagenesService: ImagenesService,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    void this.cargarDatos();
  }
  
  async cargarChoferes(): Promise<void> {
    try {
      this.choferes = await firstValueFrom(this.choferesService.listado<Chofer>(this.paginaActual, this.porPagina, this.busqueda, this.campos, this.filtroGrupo));
      void this.cargarMiniaturas();
    } catch (error) {
      console.error('Error al cargar los choferes:', error);
    } finally {
      this.cargando = false;
    }
  }

  async nuevoChofer(): Promise<void> {
    const modal = await this.modalController.create({
      component: ChoferesFormPage,
      breakpoints: [0, 1],
      initialBreakpoint: 1
    });

    await modal.present();

    const { data } = await modal.onDidDismiss();

    if (data?.guardado) {
      await this.cargarDatos();
    }
  }

  async editarChofer(id: number): Promise<void> {
    const modal = await this.modalController.create({
      component: ChoferesFormPage,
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
      header: 'Eliminar chofer',
      message: `¿Estás seguro de eliminar el chofer "${nombre}"?`,
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Eliminar',
          role: 'destructive',
          handler: () => {
            void this.eliminarChofer(id);
          }
        }
      ]
    });

    await alerta.present();
  }

  async eliminarChofer(id: number): Promise<void> {
    try {
      await firstValueFrom(this.choferesService.eliminar(id));

      const alerta = await this.alertController.create({
        header: 'Chofer eliminado',
        message: 'El chofer fue eliminado correctamente.',
        buttons: ['Aceptar']
      });

      await alerta.present();
      await alerta.onDidDismiss();

      await this.cargarDatos();
    } catch (error) {
      console.error('Error al eliminar el chofer:', error);

      const alerta = await this.alertController.create({
        header: 'Error',
        message: 'No fue posible eliminar el chofer. Revisa la conexión, los permisos de eliminación en Directus y las relaciones del registro.',
        buttons: ['Aceptar']
      });

      await alerta.present();
    }
  }

  async cargarTotal(): Promise<void> {
    try {
      this.total = await firstValueFrom(this.choferesService.total(this.busqueda, this.filtroGrupo));
    } catch (error) {
      console.error(
        'Error al obtener el total de choferes:',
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
    await this.cargarChoferes();
  }

  async cambiarPagina(
    pagina: number
  ): Promise<void> {
    this.paginaActual = pagina;
    await this.cargarChoferes();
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
