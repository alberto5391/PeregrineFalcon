import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { ActionSheetController, AlertController, ToastController } from '@ionic/angular';
import { AuthService, PerfilUsuario } from '../services/auth';
import { ImagenesService } from '../services/imagenes';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
  standalone: false,
})
export class PerfilPage implements OnInit, OnDestroy {
  perfil: PerfilUsuario | null = null;
  avatarUrl = '';
  cargando = true;
  mensaje = '';
  subiendo = false;

  @ViewChild('selectorFoto') selectorFoto?: ElementRef<HTMLInputElement>;

  private static readonly TAMANO_MAXIMO = 5 * 1024 * 1024; // 5 MB

  constructor(
    private auth: AuthService,
    private imagenes: ImagenesService,
    private router: Router,
    private alertController: AlertController,
    private actionSheetController: ActionSheetController,
    private toastController: ToastController
  ) {}

  ngOnInit(): void {
    void this.cargar();
  }

  ngOnDestroy(): void {
    if (this.avatarUrl) URL.revokeObjectURL(this.avatarUrl);
  }

  async cargar(event?: CustomEvent): Promise<void> {
    this.cargando = true;
    this.mensaje = '';
    try {
      this.perfil = await this.auth.perfil();
      if (this.perfil.avatar) {
        const blob = await this.imagenes.obtener(this.perfil.avatar, 240);
        if (this.avatarUrl) URL.revokeObjectURL(this.avatarUrl);
        this.avatarUrl = URL.createObjectURL(blob);
      }
    } catch (error) {
      console.error('Error al cargar el perfil:', error);
      this.mensaje = 'No fue posible cargar tu perfil. Revisa la conexión e inténtalo de nuevo.';
    } finally {
      this.cargando = false;
      (event?.target as HTMLIonRefresherElement | undefined)?.complete();
    }
  }

  get nombre(): string {
    const p = this.perfil;
    if (!p) return '';
    return [p.first_name, p.last_name].filter(Boolean).join(' ') || p.email.split('@')[0];
  }

  get iniciales(): string {
    return this.nombre.split(/\s+/).filter(Boolean).slice(0, 2).map(x => x[0].toUpperCase()).join('') || '?';
  }

  // Directus guarda el rol "Administrator" en inglés; se muestra en español.
  get rol(): string {
    const nombre = this.perfil?.role?.name ?? '';
    return nombre === 'Administrator' ? 'Administrador' : (nombre || 'Sin rol');
  }

  get estado(): { texto: string; color: string } {
    const estados: Record<string, { texto: string; color: string }> = {
      active: { texto: 'Activo', color: 'success' },
      invited: { texto: 'Invitado', color: 'warning' },
      draft: { texto: 'Borrador', color: 'medium' },
      suspended: { texto: 'Suspendido', color: 'danger' },
      archived: { texto: 'Archivado', color: 'medium' }
    };
    return estados[this.perfil?.status ?? ''] ?? { texto: this.perfil?.status ?? '—', color: 'medium' };
  }

  get acceso(): string {
    return this.perfil?.provider === 'default' ? 'Correo y contraseña' : (this.perfil?.provider ?? '—');
  }

  get idioma(): string {
    const idiomas: Record<string, string> = { 'es-ES': 'Español (España)', 'es-419': 'Español (Latinoamérica)', 'en-US': 'Inglés' };
    const l = this.perfil?.language;
    return l ? (idiomas[l] ?? l) : 'Predeterminado del sistema';
  }

  // Al tocar la foto: si no hay, abre el selector; si hay, ofrece cambiarla o quitarla.
  async opcionesFoto(): Promise<void> {
    if (!this.perfil?.avatar) {
      this.selectorFoto?.nativeElement.click();
      return;
    }
    const hoja = await this.actionSheetController.create({
      header: 'Foto de perfil',
      buttons: [
        { text: 'Cambiar foto', icon: 'image-outline', handler: () => { this.selectorFoto?.nativeElement.click(); } },
        { text: 'Quitar foto', icon: 'trash-outline', role: 'destructive', handler: () => { void this.quitarFoto(); } },
        { text: 'Cancelar', role: 'cancel' }
      ]
    });
    await hoja.present();
  }

  async fotoElegida(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const archivo = input.files?.[0];
    input.value = ''; // permite volver a elegir el mismo archivo
    if (!archivo || !this.perfil) return;

    if (!archivo.type.startsWith('image/')) {
      await this.aviso('El archivo debe ser una imagen (JPG, PNG, WEBP o GIF).', 'danger');
      return;
    }
    if (archivo.size > PerfilPage.TAMANO_MAXIMO) {
      await this.aviso('La imagen no debe superar 5 MB.', 'danger');
      return;
    }

    this.subiendo = true;
    const anterior = this.perfil.avatar;
    try {
      const id = await this.imagenes.subir(archivo);
      await this.auth.cambiarAvatar(id);
      await this.borrarArchivo(anterior);
      await this.cargar();
      await this.aviso('Foto de perfil actualizada.', 'success');
    } catch (error) {
      console.error('Error al subir la foto de perfil:', error);
      await this.aviso('No fue posible subir la foto. Revisa la conexión e inténtalo de nuevo.', 'danger');
    } finally {
      this.subiendo = false;
    }
  }

  private async quitarFoto(): Promise<void> {
    if (!this.perfil?.avatar) return;
    this.subiendo = true;
    const anterior = this.perfil.avatar;
    try {
      await this.auth.cambiarAvatar(null);
      await this.borrarArchivo(anterior);
      if (this.avatarUrl) URL.revokeObjectURL(this.avatarUrl);
      this.avatarUrl = '';
      await this.cargar();
      await this.aviso('Se quitó la foto de perfil.', 'medium');
    } catch (error) {
      console.error('Error al quitar la foto de perfil:', error);
      await this.aviso('No fue posible quitar la foto.', 'danger');
    } finally {
      this.subiendo = false;
    }
  }

  // La foto anterior ya no se usa: se elimina de Directus (si falla, no es grave).
  private async borrarArchivo(id: string | null): Promise<void> {
    if (!id) return;
    try { await this.auth.cliente.delete('/files/' + id); }
    catch (error) { console.warn('No se pudo borrar la foto anterior:', error); }
  }

  private async aviso(texto: string, color: string): Promise<void> {
    const toast = await this.toastController.create({ message: texto, color, duration: 2500, position: 'bottom' });
    await toast.present();
  }

  async cerrarSesion(): Promise<void> {
    const alerta = await this.alertController.create({
      header: 'Cerrar sesión',
      message: '¿Quieres salir de tu cuenta?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { text: 'Salir', role: 'destructive', handler: () => { void this.salir(); } }
      ]
    });
    await alerta.present();
  }

  private async salir(): Promise<void> {
    try { await this.auth.cerrarSesion(); }
    finally { await this.router.navigateByUrl('/login', { replaceUrl: true }); }
  }
}
