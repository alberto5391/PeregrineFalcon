import { Component, OnDestroy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LoadingController } from '@ionic/angular';
import { firstValueFrom } from 'rxjs';
import { ChoferesService } from '../services/choferes';
import { ImagenesService } from '../services/imagenes';
import { environment } from '../../environments/environment';

interface Item {
  idchofer?: number;
  [key: string]: any;
}

@Component({
  selector: 'app-choferes-view',
  templateUrl: './choferes-view.page.html',
  styleUrls: ['./choferes-view.page.scss'],
  standalone: false,
})
export class ChoferesViewPage implements OnDestroy {
  imagenUrl = '';
  mensajeImagen = '';


  item: Item | null = null;
  mensajeError: string = '';

  constructor(
    private route: ActivatedRoute,
    private choferesService: ChoferesService,
    private imagenesService: ImagenesService,
    private loading: LoadingController
  ) {}

  // Manual 14: vuelve a consultar al regresar, para ver los vehículos actualizados.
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
      this.item = await firstValueFrom(this.choferesService.detalle<Item>(Number(id)));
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
    // Los vehículos se muestran en su propia sección.
    return Object.keys(obj).filter(key => key !== 'idchofer' && key !== 'imagen' && key !== 'vehiculos');
  }

  ngOnDestroy(): void {
    if (this.imagenUrl) URL.revokeObjectURL(this.imagenUrl);
  }

  abrirPagina(): void {
    if (!this.item) {
      return;
    }

    const url = `${environment.apiUrl}/items/choferes/${this.item['idchofer']}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}
