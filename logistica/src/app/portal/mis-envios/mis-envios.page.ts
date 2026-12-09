import { Component, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { Router } from '@angular/router';
import { ModalController, ToastController } from '@ionic/angular';
import { abrirCompletarRegistro } from '../completar-registro/completar-registro.component';
import { AuthService } from '../../services/auth';
import { EnvioResumen, Perfil, PortalService } from '../../services/portal';
import { colorEstado } from '../estado';

// Pestaña 1: solo los envíos del cliente de la sesión.
@Component({
  selector: 'app-mis-envios',
  templateUrl: './mis-envios.page.html',
  styleUrls: ['../portal-comun.scss', './mis-envios.page.scss'],
  standalone: false
})
export class MisEnviosPage implements OnDestroy {
  private suscripcion: Subscription;
  perfil: Perfil | null = null;
  cargando = false;
  mensaje = '';
  color = colorEstado;

  constructor(
    private portal: PortalService,
    private auth: AuthService,
    private router: Router,
    private modalController: ModalController,
    private toastController: ToastController
  ) {
    // Si el registro se completa desde el panel lateral, se recarga esta lista.
    this.suscripcion = this.portal.datosCambiados.subscribe(() => void this.cargar());
  }

  ngOnDestroy(): void {
    this.suscripcion.unsubscribe();
  }

  async completarRegistro(): Promise<void> {
    if (!(await abrirCompletarRegistro(this.modalController, this.perfil?.usuario))) return;
    const toast = await this.toastController.create({
      message: '¡Listo! Tu registro de cliente está completo.', color: 'success', duration: 3000, position: 'bottom'
    });
    await toast.present();
  }

  ionViewWillEnter(): void { void this.cargar(); }

  async cargar(): Promise<void> {
    this.cargando = true;
    this.mensaje = '';
    try { this.perfil = await this.portal.misEnvios(); }
    catch { this.mensaje = 'No se pudieron cargar tus envíos. Desliza hacia abajo para reintentar.'; }
    finally { this.cargando = false; }
  }

  async refrescar(evento: CustomEvent): Promise<void> {
    await this.cargar();
    (evento.target as HTMLIonRefresherElement).complete();
  }

  get nombre(): string {
    return this.perfil?.cliente?.clinombre || this.perfil?.nombre || '';
  }

  contar(entregados: boolean): number {
    return (this.perfil?.envios ?? []).filter(e => (this.color(e.estado_actual) === 'success') === entregados).length;
  }

  trackEnvio(_: number, envio: EnvioResumen): number { return envio.idenvio; }

  async salir(): Promise<void> {
    try { await this.auth.cerrarSesion(); }
    finally { await this.router.navigateByUrl('/login', { replaceUrl: true }); }
  }
}
