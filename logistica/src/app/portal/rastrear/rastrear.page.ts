import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { PortalService, Rastreo } from '../../services/portal';

// Pestaña 2: rastrear cualquier envío con su número de guía.
@Component({
  selector: 'app-rastrear',
  templateUrl: './rastrear.page.html',
  styleUrls: ['../portal-comun.scss', './rastrear.page.scss'],
  standalone: false
})
export class RastrearPage {
  guia = '';
  buscando = false;
  mensaje = '';
  rastreo: Rastreo | null = null;

  constructor(private portal: PortalService, private auth: AuthService, private router: Router) {}

  async rastrear(): Promise<void> {
    this.guia = this.guia.trim().toUpperCase();
    this.mensaje = '';
    this.rastreo = null;
    if (!this.guia) { this.mensaje = 'Escribe el número de guía del envío.'; return; }
    this.buscando = true;
    try {
      const r = await this.portal.rastrear(this.guia);
      if (r.envio) this.rastreo = r;
      else this.mensaje = 'No encontramos ningún envío con la guía ' + this.guia + '. Revisa el código.';
    } catch (error: any) {
      this.mensaje = error?.response ? 'No se pudo consultar el envío. Inténtalo de nuevo.' : error.message;
    } finally { this.buscando = false; }
  }

  limpiar(): void { this.guia = ''; this.rastreo = null; this.mensaje = ''; }

  async salir(): Promise<void> {
    try { await this.auth.cerrarSesion(); }
    finally { await this.router.navigateByUrl('/login', { replaceUrl: true }); }
  }
}
