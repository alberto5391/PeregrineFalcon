import { Component } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { AuthService } from './services/auth';
import { ImagenesService } from './services/imagenes';

interface Enlace { ruta: string; texto: string; icono: string; }
interface Seccion { titulo: string; enlaces: Enlace[]; }

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  // Las mismas secciones que la barra inferior de tabs.
  enlaces: Enlace[] = [
    { ruta: '/tabs/envios-list', texto: 'Envíos', icono: 'cube-outline' },
    { ruta: '/tabs/flotas-list', texto: 'Vehículos', icono: 'car-sport-outline' },
    { ruta: '/tabs/resumen', texto: 'Resumen', icono: 'stats-chart-outline' }
  ];

  // Catálogos agrupados por tema; se abren dentro de /tabs para conservar la barra inferior.
  secciones: Seccion[] = [
    { titulo: 'Operación', enlaces: [
      { ruta: '/tabs/paquetesdetalle-list', texto: 'Paquetes', icono: 'archive-outline' },
      { ruta: '/tabs/historialrastreo-list', texto: 'Historial de rastreo', icono: 'locate-outline' },
      { ruta: '/tabs/incidencias-list', texto: 'Incidencias', icono: 'warning-outline' },
      { ruta: '/tabs/pagos-list', texto: 'Pagos', icono: 'cash-outline' },
      { ruta: '/tabs/tbmantenimiento-list', texto: 'Mantenimiento', icono: 'construct-outline' },
      { ruta: '/tabs/tbinventarioalmacen-list', texto: 'Inventario de almacén', icono: 'file-tray-stacked-outline' }
    ] },
    { titulo: 'Clientes', enlaces: [
      { ruta: '/tabs/clientes-list', texto: 'Clientes', icono: 'people-outline' },
      { ruta: '/tabs/telefonocliente-list', texto: 'Teléfonos', icono: 'call-outline' },
      { ruta: '/tabs/direccioncliente-list', texto: 'Direcciones', icono: 'home-outline' }
    ] },
    { titulo: 'Personal y sedes', enlaces: [
      { ruta: '/tabs/choferes-list', texto: 'Choferes', icono: 'id-card-outline' },
      { ruta: '/tabs/sucursales-list', texto: 'Sucursales', icono: 'business-outline' }
    ] },
    { titulo: 'Geografía', enlaces: [
      { ruta: '/tabs/estados-list', texto: 'Estados', icono: 'map-outline' },
      { ruta: '/tabs/municipios-list', texto: 'Municipios', icono: 'location-outline' }
    ] }
    // Práctica del Manual 17 oculta del menú; sigue disponible en /ejemplos-campos.
  ];

  usuario: { nombre: string; email: string; avatar: string | null } | null = null;
  avatarUrl = '';
  private avatarId: string | null = null;
  rutaActual = '';

  constructor(private auth: AuthService, private router: Router, private imagenes: ImagenesService) {
    // Para resaltar en el menú la sección abierta.
    this.router.events.pipe(filter(e => e instanceof NavigationEnd))
      .subscribe(e => this.rutaActual = (e as NavigationEnd).urlAfterRedirects.split('?')[0]);
  }

  // Al abrir el menú se consulta quién tiene la sesión (cambia tras login/logout).
  async alAbrirMenu(): Promise<void> {
    try { this.usuario = await this.auth.usuarioActual(); }
    catch { this.usuario = null; }
    await this.cargarAvatar(this.usuario?.avatar ?? null);
  }

  // Descarga la foto solo si cambió desde la última vez.
  private async cargarAvatar(id: string | null): Promise<void> {
    if (id === this.avatarId) return;
    if (this.avatarUrl) URL.revokeObjectURL(this.avatarUrl);
    this.avatarUrl = '';
    this.avatarId = id;
    if (!id) return;
    try { this.avatarUrl = URL.createObjectURL(await this.imagenes.obtener(id, 96)); }
    catch { this.avatarUrl = ''; }
  }

  activo(ruta: string): boolean {
    return this.rutaActual === ruta;
  }

  get iniciales(): string {
    return (this.usuario?.nombre ?? '?')
      .split(/\s+/).filter(Boolean).slice(0, 2).map(p => p[0].toUpperCase()).join('');
  }

  async salir(): Promise<void> {
    try { await this.auth.cerrarSesion(); }
    finally { await this.router.navigateByUrl('/login', { replaceUrl: true }); }
  }
}
