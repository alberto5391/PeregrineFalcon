import { Router } from '@angular/router';
import * as apariencia from '../services/apariencia';
import { FILTROS_PAQUETES } from '../services/filtros-listas';
import { AuthService } from '../services/auth';
import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { firstValueFrom } from 'rxjs';
import { PaquetesdetalleService } from '../services/paquetesdetalle';
import { EnviosFormPage } from '../envios-form/envios-form.page';

// Registro tal como llega de Directus (incluye relaciones expandidas).
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PaqueteDetalle = any;

@Component({
  selector: 'app-paquetesdetalle-list',
  templateUrl: './paquetesdetalle-list.page.html',
  styleUrls: ['./paquetesdetalle-list.page.scss'],
  standalone: false,
})
export class PaquetesdetalleListPage implements OnInit {
  total: number = 0;
  paginaActual: number = 1;
  porPagina: number = 5;
  busqueda: string = '';
  cargando: boolean = true;
  // Campos del listado, con los nombres de las relaciones para la tarjeta.
  campos: string = '*,fkenvio.idenvio,fkenvio.numeroguia';
  ap = apariencia;

  // Filtro rápido (segmentos de arriba).
  grupos = FILTROS_PAQUETES;
  grupoActual: string = 'todos';

  private get filtroGrupo(): object | null {
    return this.grupos.find(g => g.clave === this.grupoActual)?.filtro ?? null;
  }

  async cambiarGrupo(event: CustomEvent<{ value?: string | number | null }>): Promise<void> {
    this.grupoActual = String(event.detail.value ?? 'todos');
    this.paginaActual = 1;
    await this.cargarDatos();
  }

  titulo: string = 'Paquetes';

  paquetesdetalles: PaqueteDetalle[] = [];

  constructor(
    private modalController: ModalController,
    private paquetesdetalleService: PaquetesdetalleService,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    void this.cargarDatos();
  }

  async cargarPaquetesDetalles(): Promise<void> {
    try {
      this.paquetesdetalles = await firstValueFrom(this.paquetesdetalleService.listado<PaqueteDetalle>(this.paginaActual, this.porPagina, this.busqueda, this.campos, this.filtroGrupo));
    } catch (error) {
      console.error('Error al cargar paquetes detalle:', error);
    } finally {
      this.cargando = false;
    }
  }


  // Los paquetes se capturan dentro del envío: para cambiarlos se abre su envío.
  async abrirEnvio(idEnvio: number): Promise<void> {
    const modal = await this.modalController.create({
      component: EnviosFormPage,
      componentProps: { id: idEnvio },
      breakpoints: [0, 1],
      initialBreakpoint: 1
    });

    await modal.present();

    const { data } = await modal.onDidDismiss();

    if (data?.guardado) {
      await this.cargarDatos();
    }
  }

  async cargarTotal(): Promise<void> {
    try {
      this.total = await firstValueFrom(this.paquetesdetalleService.total(this.busqueda, this.filtroGrupo));
    } catch (error) {
      console.error(
        'Error al obtener el total de paquetesdetalle:',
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
    await this.cargarPaquetesDetalles();
  }

  async cambiarPagina(
    pagina: number
  ): Promise<void> {
    this.paginaActual = pagina;
    await this.cargarPaquetesDetalles();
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
