import { Component, ElementRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { ActionSheetController, AlertController, MenuController, ModalController, ToastController } from '@ionic/angular';
import { AuthService } from '../services/auth';
import { DireccionPortal, Perfil, PortalService, TelefonoPortal } from '../services/portal';
import { TelefonoFormComponent } from './telefono-form/telefono-form.component';
import { DireccionFormComponent } from './direccion-form/direccion-form.component';
import * as apariencia from '../services/apariencia';
import { colorEstado } from './estado';
import { abrirCompletarRegistro } from './completar-registro/completar-registro.component';

// Contenedor del portal de clientes: dos pestañas ("Mis envíos" y "Rastrear")
// y el panel lateral "Mi cuenta" con la información del cliente.
@Component({
  selector: 'app-portal',
  templateUrl: './portal.page.html',
  styleUrls: ['./portal.page.scss'],
  standalone: false
})
export class PortalPage {
  ap = apariencia;
  cuenta: Perfil | null = null;
  cargandoCuenta = false;
  errorCuenta = '';
  subiendoFoto = false;

  @ViewChild('selectorFoto') selectorFoto?: ElementRef<HTMLInputElement>;

  constructor(
    private menu: MenuController,
    private portal: PortalService,
    private auth: AuthService,
    private router: Router,
    private actionSheetController: ActionSheetController,
    private toastController: ToastController,
    private modalController: ModalController,
    private alertController: AlertController
  ) {}

  async completarRegistro(): Promise<void> {
    await this.menu.close('portal');
    if (!(await abrirCompletarRegistro(this.modalController, this.cuenta?.usuario))) return;
    await this.aviso('¡Listo! Tu registro de cliente está completo.', 'success');
    await this.router.navigateByUrl('/portal/envios');
  }

  // El menú "principal" es de administración: el cliente usa el suyo.
  ionViewWillEnter(): void {
    void this.menu.enable(false, 'principal');
    void this.menu.enable(true, 'portal');
  }
  ionViewWillLeave(): void {
    void this.menu.enable(true, 'principal');
  }

  // Se consulta cada vez que se abre el panel para mostrar datos al día.
  async cargarCuenta(): Promise<void> {
    this.cargandoCuenta = true;
    this.errorCuenta = '';
    try {
      this.cuenta = await this.portal.misEnvios();
    } catch (error) {
      console.error('Error al cargar la cuenta:', error);
      this.errorCuenta = 'No fue posible cargar tu información.';
    } finally {
      this.cargandoCuenta = false;
    }
  }

  get nombreCompleto(): string {
    const c = this.cuenta?.cliente;
    if (c) return [c.clinombre, c.cliapepat, c.cliapemat].filter(Boolean).join(' ');
    const u = this.cuenta?.usuario;
    return [u?.first_name, u?.last_name].filter(Boolean).join(' ');
  }

  get correo(): string {
    return this.cuenta?.cliente?.cliemail || this.cuenta?.usuario?.email || '';
  }

  get iniciales(): string {
    return this.nombreCompleto.split(/\s+/).filter(Boolean).slice(0, 2).map(p => p[0].toUpperCase()).join('') || '?';
  }

  get entregados(): number {
    return (this.cuenta?.envios ?? []).filter(e => colorEstado(e.estado_actual) === 'success').length;
  }

  get enProceso(): number {
    return (this.cuenta?.envios.length ?? 0) - this.entregados;
  }

  // ---- Edición de la cuenta (todo pasa por el flujo app-mi-cuenta) ----
  async editarDatos(): Promise<void> {
    if (!this.cuenta?.cliente) return;
    if (await abrirCompletarRegistro(this.modalController, this.cuenta.usuario, this.cuenta.cliente)) {
      await this.cargarCuenta();
      await this.aviso('Datos actualizados.', 'success');
    }
  }

  async editarTelefono(telefono?: TelefonoPortal): Promise<void> {
    await this.abrirFormulario(TelefonoFormComponent, { telefono: telefono ?? null });
  }

  async editarDireccion(direccion?: DireccionPortal): Promise<void> {
    await this.abrirFormulario(DireccionFormComponent, { direccion: direccion ?? null });
  }

  async eliminarTelefono(t: TelefonoPortal): Promise<void> {
    await this.confirmarEliminar('Eliminar teléfono', '¿Quitar el ' + this.ap.formatoTelefono(t.telefono) + ' de tu cuenta?',
      () => this.portal.eliminarTelefono(t.idtelcli), 'Teléfono eliminado.');
  }

  async eliminarDireccion(d: DireccionPortal): Promise<void> {
    await this.confirmarEliminar('Eliminar dirección', '¿Quitar el domicilio "' + d.tipo_domicilio + '" (' + d.calle + ' ' + d.numex + ')?',
      () => this.portal.eliminarDireccion(d.iddircliente), 'Dirección eliminada.');
  }

  private async abrirFormulario(component: typeof TelefonoFormComponent | typeof DireccionFormComponent, componentProps: object): Promise<void> {
    const modal = await this.modalController.create({ component, componentProps, breakpoints: [0, 1], initialBreakpoint: 1 });
    await modal.present();
    const { data } = await modal.onDidDismiss();
    if (data?.guardado) {
      await this.cargarCuenta();
      await this.aviso(data.mensaje || 'Cambios guardados.', 'success');
    }
  }

  private async confirmarEliminar(header: string, message: string, accion: () => Promise<void>, exito: string): Promise<void> {
    const alerta = await this.alertController.create({
      header,
      message,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { text: 'Eliminar', role: 'destructive', handler: () => { void this.ejecutarEliminar(accion, exito); } }
      ]
    });
    await alerta.present();
  }

  private async ejecutarEliminar(accion: () => Promise<void>, exito: string): Promise<void> {
    try {
      await accion();
      await this.cargarCuenta();
      await this.aviso(exito, 'medium');
    } catch (error) {
      await this.aviso(error instanceof Error && error.message ? error.message : 'No fue posible eliminar.', 'danger');
    }
  }

  get foto(): string {
    return this.cuenta?.cliente?.foto ?? '';
  }

  // Sin foto abre el selector; con foto ofrece cambiarla o quitarla.
  async opcionesFoto(): Promise<void> {
    if (!this.foto) {
      this.selectorFoto?.nativeElement.click();
      return;
    }
    const hoja = await this.actionSheetController.create({
      header: 'Foto de perfil',
      buttons: [
        { text: 'Cambiar foto', icon: 'image-outline', handler: () => { this.selectorFoto?.nativeElement.click(); } },
        { text: 'Quitar foto', icon: 'trash-outline', role: 'destructive', handler: () => { void this.guardarFoto(null); } },
        { text: 'Cancelar', role: 'cancel' }
      ]
    });
    await hoja.present();
  }

  async fotoElegida(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const archivo = input.files?.[0];
    input.value = ''; // permite volver a elegir el mismo archivo
    if (!archivo) return;

    if (!/^image\/(jpeg|png|webp)$/.test(archivo.type)) {
      await this.aviso('Elige una imagen JPG, PNG o WEBP.', 'danger');
      return;
    }
    if (archivo.size > 10 * 1024 * 1024) {
      await this.aviso('La imagen no debe superar 10 MB.', 'danger');
      return;
    }

    try {
      await this.guardarFoto(await this.reducirImagen(archivo));
    } catch (error) {
      console.error('No se pudo procesar la imagen:', error);
      await this.aviso('No fue posible leer esa imagen.', 'danger');
    }
  }

  private async guardarFoto(foto: string | null): Promise<void> {
    this.subiendoFoto = true;
    try {
      await this.portal.cambiarFoto(foto);
      if (this.cuenta?.cliente) this.cuenta.cliente.foto = foto;
      await this.aviso(foto ? 'Foto de perfil actualizada.' : 'Se quitó la foto de perfil.', foto ? 'success' : 'medium');
    } catch (error) {
      console.error('Error al guardar la foto:', error);
      await this.aviso('No fue posible guardar la foto. Inténtalo de nuevo.', 'danger');
    } finally {
      this.subiendoFoto = false;
    }
  }

  // Recorta al centro en cuadrado y reduce a 240 px JPEG (unos 15-30 KB) para guardarla ligera.
  private reducirImagen(archivo: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(archivo);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        const lado = 240;
        const recorte = Math.min(img.naturalWidth, img.naturalHeight);
        const canvas = document.createElement('canvas');
        canvas.width = lado;
        canvas.height = lado;
        const ctx = canvas.getContext('2d');
        if (!ctx) { reject(new Error('Canvas no disponible')); return; }
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, lado, lado);
        ctx.drawImage(img, (img.naturalWidth - recorte) / 2, (img.naturalHeight - recorte) / 2, recorte, recorte, 0, 0, lado, lado);
        let calidad = 0.85;
        let datos = canvas.toDataURL('image/jpeg', calidad);
        while (datos.length > 58000 && calidad > 0.4) {
          calidad -= 0.1;
          datos = canvas.toDataURL('image/jpeg', calidad);
        }
        resolve(datos);
      };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Imagen inválida')); };
      img.src = url;
    });
  }

  private async aviso(texto: string, color: string): Promise<void> {
    const toast = await this.toastController.create({ message: texto, color, duration: 2500, position: 'bottom' });
    await toast.present();
  }

  async salir(): Promise<void> {
    await this.menu.close('portal');
    try { await this.auth.cerrarSesion(); }
    finally { await this.router.navigateByUrl('/login', { replaceUrl: true }); }
  }
}
