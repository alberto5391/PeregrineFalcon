import { Component, Input } from '@angular/core';
import { EventoRastreo, Rastreo } from '../../services/portal';
import { colorEstado, conProblema, pasoEstado } from '../estado';

// Tarjeta con el estado, pasos, historial y paquetes de un envío.
// La usan las pestañas "Mis envíos" (detalle) y "Rastrear".
@Component({
  selector: 'app-rastreo-resultado',
  templateUrl: './rastreo-resultado.component.html',
  styleUrls: ['./rastreo-resultado.component.scss'],
  standalone: false
})
export class RastreoResultadoComponent {
  @Input({ required: true }) rastreo!: Rastreo;

  readonly pasos = [
    { titulo: 'Recibido', icono: 'archive-outline' },
    { titulo: 'En camino', icono: 'car-outline' },
    { titulo: 'Entregado', icono: 'checkmark-done-outline' }
  ];

  paso = pasoEstado;
  problema = conProblema;
  color = colorEstado;

  // Historial del más reciente al más antiguo.
  eventos(historial: EventoRastreo[]): EventoRastreo[] {
    return [...historial].sort((a, b) => b.fechaevento.localeCompare(a.fechaevento));
  }

  totalPeso(): string {
    return (this.rastreo.envio?.paquetes ?? []).reduce((t, p) => t + Number(p.pesokg), 0).toFixed(2);
  }
}
