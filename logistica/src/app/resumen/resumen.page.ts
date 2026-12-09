import { Component } from '@angular/core';
import { Resumen, ResumenService } from '../services/resumen';
import { colorEstadoEnvio } from '../services/estados-envio';
import { colorEstadoFlota } from '../services/estados-flota';

@Component({
  selector: 'app-resumen',
  templateUrl: './resumen.page.html',
  styleUrls: ['./resumen.page.scss'],
  standalone: false
})
export class ResumenPage {
  datos: Resumen | null = null;
  cargando = false;
  mensaje = '';
  actualizado: Date | null = null;

  colorEnvio = colorEstadoEnvio;
  colorFlota = colorEstadoFlota;

  constructor(private servicio: ResumenService) {}

  ionViewWillEnter(): void { void this.cargar(); }

  async cargar(evento?: CustomEvent): Promise<void> {
    if (this.cargando) { (evento?.target as HTMLIonRefresherElement | null)?.complete(); return; }
    this.cargando = true; this.mensaje = '';
    try {
      this.datos = await this.servicio.consultar();
      this.actualizado = new Date();
    } catch {
      this.mensaje = 'No se pudo cargar el resumen. Intenta actualizarlo.';
    } finally {
      this.cargando = false;
      (evento?.target as HTMLIonRefresherElement | null)?.complete();
    }
  }

  // Porcentaje entero (0-100) para anchos de barra y textos.
  porcentaje(valor: number, total: number): number {
    return total ? Math.round((valor / total) * 100) : 0;
  }
}
