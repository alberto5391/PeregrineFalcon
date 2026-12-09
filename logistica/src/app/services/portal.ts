import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { AuthService } from './auth';
import { environment } from '../../environments/environment';

// El rol Cliente no lee las tablas directamente: usa Flows de Directus.
// - app-mis-envios: solo los envíos del correo de la sesión.
// - app-rastrear: cualquier envío por su número de guía (quien tenga la guía ve el estado);
//   los datos privados de los paquetes solo se devuelven al dueño.

export interface EnvioResumen {
  idenvio: number;
  numeroguia: string;
  estado_actual: string;
  categoria_paquete: string;
  fechadeenvio: string | null;
  fechadeentrega: string | null;
  paquetes: { idpaquete: number }[];
}

export interface ClientePortal {
  idcliente: number;
  clinombre: string;
  cliapepat: string;
  cliapemat?: string | null;
  cliemail?: string;
  clirfc?: string | null;
  clicurp?: string | null;
  activo?: boolean | number;
  fecha?: string | null;
  foto?: string | null;
}

export interface DatosRegistroCliente {
  clinombre: string;
  cliapepat: string;
  cliapemat: string;
  clirfc: string | null;
  clicurp: string;
}

export interface RespuestaCuenta { ok?: boolean; error?: string; mensaje?: string; }

export interface DatosDireccion {
  id?: number;
  tipo_domicilio: string;
  calle: string;
  numex: string;
  numint: string | null;
  colonia: string;
  codigopostal: string;
  fkmunicipio: number;
  referencias: string;
}

export interface CatalogoMunicipios {
  estados: { idestado: number; estadonombre: string }[];
  municipios: { idmunicipio: number; munnombre: string; fkestado: number }[];
}

export interface TelefonoPortal { idtelcli: number; telefono: string; tipo_telefono: string; }

export interface DireccionPortal {
  iddircliente: number;
  tipo_domicilio: string;
  calle: string;
  numex: string;
  numint: string | null;
  colonia: string;
  codigopostal: string;
  referencias: string | null;
  fkmunicipio: { idmunicipio?: number; munnombre: string; fkestado: { idestado?: number; estadonombre: string } | null } | null;
}

export interface Perfil {
  admin: boolean;
  nombre: string | null;
  usuario?: { first_name: string | null; last_name: string | null; email: string | null; last_access: string | null };
  cliente: ClientePortal | null;
  telefonos?: TelefonoPortal[];
  direcciones?: DireccionPortal[];
  envios: EnvioResumen[];
}

export interface PaqueteRastreo {
  idpaquete: number;
  codigobarras: string | null;
  largocm: string;
  anchocm: string;
  altocm: string;
  pesokg: string;
  descripcion: string | null;
}

export interface EventoRastreo {
  idhistorial: number;
  estado: string;
  fksucursal: { nombresucursal: string } | null;
  ubicacion: string | null;
  comentarios: string | null;
  fechaevento: string;
}

export interface Rastreo {
  envio: (Omit<EnvioResumen, 'paquetes'> & { tipo_cuidado: string; paquetes: PaqueteRastreo[] }) | null;
  // true si el envío es del usuario; si no, el servidor oculta código y descripción de los paquetes.
  propio: boolean;
  historial: EventoRastreo[];
}

// Formato de guía de la empresa (numeroguia varchar(10)).
export const FORMATO_GUIA = /^[A-Z0-9-]{1,10}$/;

@Injectable({ providedIn: 'root' })
export class PortalService {
  // Avisa a las pantallas del portal que los datos del cliente cambiaron.
  readonly datosCambiados = new Subject<void>();

  constructor(private auth: AuthService) {}

  async misEnvios(): Promise<Perfil> {
    const r = await this.auth.cliente.get<Perfil>('/flows/trigger/' + environment.flujos.misEnvios);
    return r.data;
  }

  // Todas las acciones del cliente sobre SU cuenta pasan por el flujo app-mi-cuenta.
  // El servidor toma el correo de la sesión: un cliente solo puede tocar sus propios datos.
  private async miCuenta<T = object>(cuerpo: object): Promise<RespuestaCuenta & T> {
    const r = await this.auth.cliente.post<RespuestaCuenta & T>('/flows/trigger/' + environment.flujos.miCuenta, cuerpo);
    const datos = (r.data ?? {}) as RespuestaCuenta & T;
    if (datos.ok !== true) throw new Error(datos.error || 'No fue posible completar la acción.');
    return datos;
  }

  async completarRegistro(datos: DatosRegistroCliente): Promise<void> {
    await this.miCuenta({ tipo: 'registro', ...datos });
    this.datosCambiados.next();
  }

  async editarDatos(datos: DatosRegistroCliente): Promise<void> {
    await this.miCuenta({ tipo: 'datos', ...datos });
    this.datosCambiados.next();
  }

  // Cambia (data URL JPEG reducida) o quita (null) la foto.
  async cambiarFoto(foto: string | null): Promise<void> {
    await this.miCuenta({ tipo: 'foto', foto });
  }

  async guardarTelefono(datos: { id?: number; telefono: string; tipo_telefono: string }): Promise<string> {
    return (await this.miCuenta({ tipo: 'telefono', ...datos })).mensaje ?? '';
  }

  async eliminarTelefono(id: number): Promise<void> {
    await this.miCuenta({ tipo: 'telefono', accion: 'eliminar', id });
  }

  async guardarDireccion(datos: DatosDireccion): Promise<string> {
    return (await this.miCuenta({ tipo: 'direccion', ...datos })).mensaje ?? '';
  }

  async eliminarDireccion(id: number): Promise<void> {
    await this.miCuenta({ tipo: 'direccion', accion: 'eliminar', id });
  }

  async catalogoMunicipios(): Promise<CatalogoMunicipios> {
    const r = await this.miCuenta<CatalogoMunicipios>({ tipo: 'municipios' });
    return { estados: r.estados ?? [], municipios: r.municipios ?? [] };
  }

  async rastrear(guia: string): Promise<Rastreo> {
    const codigo = guia.trim().toUpperCase();
    if (!FORMATO_GUIA.test(codigo)) throw new Error('Escribe un número de guía válido (letras, números y guiones; máximo 10).');
    const r = await this.auth.cliente.get<Rastreo>('/flows/trigger/' + environment.flujos.rastrear, { params: { guia: codigo } });
    return r.data;
  }
}
