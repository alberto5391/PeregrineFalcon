import { Component, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { EnviosService, decimales, pesoTotal, volumen, volumenTotal } from '../services/envios';
import { ImagenesService } from '../services/imagenes';

@Component({
  selector: 'app-envio-detalle',
  templateUrl: './envio-detalle.page.html',
  styleUrls: ['./envio-detalle.page.scss'],
  standalone: false,
})
export class EnvioDetallePage implements OnDestroy {
  envio: any = null;
  imagenUrl = '';
  mensajeImagen = '';
  // Manual 19: cálculos de los paquetes guardados.
  decimales = decimales; pesoTotal = pesoTotal; volumen = volumen; volumenTotal = volumenTotal;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private enviosService: EnviosService,
    private imagenesService: ImagenesService
  ) {}

  ionViewWillEnter() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.cargarDetalle(id);
    }
  }

  async cargarDetalle(id: string) {
    if (this.imagenUrl) URL.revokeObjectURL(this.imagenUrl);
    this.imagenUrl = '';
    this.mensajeImagen = '';
    try {
      this.envio = await firstValueFrom(this.enviosService.detalle<any>(Number(id)));
      if (this.envio.imagen) {
        try { this.imagenUrl = URL.createObjectURL(await this.imagenesService.obtener(this.envio.imagen)); }
        catch { this.mensajeImagen = 'No fue posible cargar el comprobante de entrega.'; }
      }
    } catch (error) {
      console.error('Error al cargar el detalle:', error);
    }
  }

  ngOnDestroy(): void {
    if (this.imagenUrl) URL.revokeObjectURL(this.imagenUrl);
  }

  async eliminarEnvio() {
    const confirmar = confirm('¿Estás seguro de que deseas eliminar este envío de la base de datos?');

    if (confirmar) {
      try {
        await firstValueFrom(this.enviosService.eliminar(this.envio.idenvio));
        console.log('Envío eliminado correctamente');
        // Regresamos a la lista maestra
        this.router.navigate(['/tabs/envios-list']);
      } catch (error) {
        console.error('Error al eliminar el envío:', error);
      }
    }
  }
}
