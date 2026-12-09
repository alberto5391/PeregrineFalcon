import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PortalService, Rastreo } from '../../services/portal';

// Detalle de uno de "Mis envíos" (se abre desde la pestaña 1).
@Component({
  selector: 'app-envio-cliente',
  templateUrl: './envio-cliente.page.html',
  styleUrls: ['../portal-comun.scss'],
  standalone: false
})
export class EnvioClientePage {
  guia = '';
  rastreo: Rastreo | null = null;
  cargando = false;
  mensaje = '';

  constructor(private route: ActivatedRoute, private portal: PortalService) {}

  ionViewWillEnter(): void {
    this.guia = this.route.snapshot.paramMap.get('guia') ?? '';
    void this.cargar();
  }

  async cargar(): Promise<void> {
    this.cargando = true;
    this.mensaje = '';
    try {
      const r = await this.portal.rastrear(this.guia);
      this.rastreo = r.envio ? r : null;
      if (!r.envio) this.mensaje = 'No encontramos este envío.';
    } catch { this.mensaje = 'No se pudo cargar el envío. Desliza hacia abajo para reintentar.'; }
    finally { this.cargando = false; }
  }

  async refrescar(evento: CustomEvent): Promise<void> {
    await this.cargar();
    (evento.target as HTMLIonRefresherElement).complete();
  }
}
