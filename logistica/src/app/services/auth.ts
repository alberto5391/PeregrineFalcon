import { Injectable } from '@angular/core';
import axios from 'axios';
import { environment } from '../../environments/environment';
interface SesionDirectus {
  access_token: string;
  refresh_token: string;
  expires: number;
}
export interface PerfilUsuario {
  id: string;
  first_name: string | null;
  last_name: string | null;
  email: string;
  title: string | null;
  location: string | null;
  description: string | null;
  tags: string[] | null;
  avatar: string | null;
  language: string | null;
  status: string;
  last_access: string | null;
  provider: string;
  email_notifications: boolean;
  role: { name: string; description: string | null } | null;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private token = '';
  private refreshToken = '';
  private expira = 0;
  // Rol del usuario: lo responde el Flow app-mis-envios (null = aún no consultado).
  private esAdministrador: boolean | null = null;
  readonly cliente = axios.create({ baseURL: environment.apiUrl });

  constructor() {
    this.cliente.interceptors.request.use(config => {
      if (this.token) config.headers.set('Authorization', 'Bearer ' + this.token);
      return config;
    });
  }

  private guardar(datos: SesionDirectus): void {
    this.token = datos.access_token;
    this.refreshToken = datos.refresh_token;
    this.expira = Date.now() + Number(datos.expires);
  }

  async ingresar(email: string, password: string): Promise<void> {
    const response = await axios.post<{ data: SesionDirectus }>(environment.apiUrl + '/auth/login', {
      email: email.trim(), password, mode: 'json'
    });
    this.guardar(response.data.data);
    this.esAdministrador = null;
  }

  // last_name guarda los apellidos (paterno y materno), como en la tabla clientes.
  async registrar(email: string, password: string, nombre: string, apellidos = ''): Promise<void> {
    await axios.post(environment.apiUrl + '/users/register', {
      email: email.trim(), password, first_name: nombre.trim(), last_name: apellidos.trim() || undefined
    });
  }

  activa(): boolean {
    return !!this.token && Date.now() < this.expira;
  }

  async renovar(): Promise<void> {
    const response = await axios.post<{ data: SesionDirectus }>(environment.apiUrl + '/auth/refresh', {
      refresh_token: this.refreshToken, mode: 'json'
    });
    this.guardar(response.data.data);
  }

  async validarSesion(): Promise<boolean> {
    try {
      if (!this.activa()) {
        if (!this.refreshToken) return false;
        await this.renovar();
      }
      await this.cliente.get('/users/me', { params: { fields: 'id' } });
      return true;
    } catch {
      this.limpiar();
      return false;
    }
  }

  // Consulta (una vez por sesión) si el usuario es administrador o cliente.
  async esAdmin(): Promise<boolean> {
    if (this.esAdministrador === null) {
      const r = await this.cliente.get<{ admin: boolean }>('/flows/trigger/' + environment.flujos.misEnvios);
      this.esAdministrador = r.data?.admin === true;
    }
    return this.esAdministrador;
  }

  // Nombre y correo del usuario de la sesión (para mostrarlos en el menú).
  async usuarioActual(): Promise<{ nombre: string; email: string; avatar: string | null }> {
    const r = await this.cliente.get<{ data: { first_name: string | null; last_name: string | null; email: string; avatar: string | null } }>(
      '/users/me', { params: { fields: 'first_name,last_name,email,avatar' } }
    );
    const u = r.data.data;
    const nombre = [u.first_name, u.last_name].filter(Boolean).join(' ') || u.email.split('@')[0];
    return { nombre, email: u.email, avatar: u.avatar ?? null };
  }

  // Perfil completo del usuario de la sesión (sin contraseña, token ni secretos).
  async perfil(): Promise<PerfilUsuario> {
    const r = await this.cliente.get<{ data: PerfilUsuario }>('/users/me', { params: {
      fields: 'id,first_name,last_name,email,title,location,description,tags,avatar,language,status,' +
        'last_access,provider,email_notifications,role.name,role.description'
    } });
    return r.data.data;
  }

  // Asigna (o quita con null) la foto de perfil del usuario de la sesión.
  async cambiarAvatar(idArchivo: string | null): Promise<void> {
    await this.cliente.patch('/users/me', { avatar: idArchivo });
  }

  private limpiar(): void {
    this.token = '';
    this.refreshToken = '';
    this.expira = 0;
    this.esAdministrador = null;
  }

  async cerrarSesion(): Promise<void> {
    try {
      if (this.refreshToken) await axios.post(environment.apiUrl + '/auth/logout', {
        refresh_token: this.refreshToken, mode: 'json'
      });
    } finally { this.limpiar(); }
  }
}
