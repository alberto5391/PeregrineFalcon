import { Component, OnDestroy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LoadingController } from '@ionic/angular';
import { firstValueFrom } from 'rxjs';
import { IncidenciasService } from '../services/incidencias';
import { ImagenesService } from '../services/imagenes';
import { environment } from '../../environments/environment';

interface Item {
  idincidencia?: number;
  [key: string]: any;
}

@Component({
  selector: 'app-incidencias-view',
  templateUrl: './incidencias-view.page.html',
  styleUrls: ['./incidencias-view.page.scss'],
  standalone: false,
})
export class IncidenciasViewPage implements OnDestroy {
  imagenUrl = '';
  mensajeImagen = '';


  item: Item | null = null;
  mensajeError: string = '';

  constructor(
    private route: ActivatedRoute,
    private incidenciasService: IncidenciasService,
    private imagenesService: ImagenesService,
    private loading: LoadingController
  ) {}

  ionViewWillEnter(): void {
    this.cargarItem();
  }

  async cargarItem(): Promise<void> {
    const id = this.route.snapshot.paramMap.get('id');

    if (this.imagenUrl) URL.revokeObjectURL(this.imagenUrl);
    this.imagenUrl = '';
    this.mensajeImagen = '';
    this.item = null;
    this.mensajeError = '';

    if (!id) {
      this.mensajeError = 'No se recibió el ID del registro.';
      return;
    }

    const loading = await this.loading.create({
      message: 'Cargando...',
      spinner: 'bubbles',
    });

    await loading.present();

    try {
      this.item = await firstValueFrom(this.incidenciasService.detalle<Item>(Number(id)));
      if (this.item['imagen']) {
        try { this.imagenUrl = URL.createObjectURL(await this.imagenesService.obtener(this.item['imagen'])); }
        catch { this.mensajeImagen = 'No fue posible cargar la imagen.'; }
      }
    } catch (error) {
      console.error('Error al cargar:', error);
      this.mensajeError = 'No se pudo cargar el registro. Revisa el ID, la conexión y los permisos de lectura.';
    } finally {
      await loading.dismiss();
    }
  }

  getKeys(obj: any): string[] {
    return Object.keys(obj).filter(key => key !== 'idincidencia' && key !== 'imagen');
  }

  ngOnDestroy(): void {
    if (this.imagenUrl) URL.revokeObjectURL(this.imagenUrl);
  }

  abrirPagina(): void {
    if (!this.item) {
      return;
    }

    const url = `${environment.apiUrl}/items/incidencias/${this.item['idincidencia']}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}
