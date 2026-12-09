import { Injectable } from '@angular/core';
import { defer, map, Observable } from 'rxjs';
import { AuthService } from './auth';
import { environment } from '../../environments/environment';

export interface EstadosGuardar {
  estadonombre: string;
  estadoclave: string;
  activo: boolean;
}

export interface EstadosDetalle {
  idestado: number;
  estadonombre: string;
  estadoclave: string;
  activo: boolean | number;
}

// Abreviaturas usuales de las entidades de México (nombre sin acentos, en mayúsculas).
const CLAVES_CONOCIDAS: Record<string, string> = {
  'AGUASCALIENTES': 'AGS', 'BAJA CALIFORNIA': 'BC', 'BAJA CALIFORNIA SUR': 'BCS',
  'CAMPECHE': 'CAMP', 'CHIAPAS': 'CHIS', 'CHIHUAHUA': 'CHIH', 'CIUDAD DE MEXICO': 'CDMX',
  'COAHUILA': 'COAH', 'COLIMA': 'COL', 'DURANGO': 'DGO', 'GUANAJUATO': 'GTO',
  'GUERRERO': 'GRO', 'HIDALGO': 'HGO', 'JALISCO': 'JAL', 'ESTADO DE MEXICO': 'MEX',
  'MEXICO': 'MEX', 'MICHOACAN': 'MICH', 'MORELOS': 'MOR', 'NAYARIT': 'NAY',
  'NUEVO LEON': 'NL', 'OAXACA': 'OAX', 'PUEBLA': 'PUE', 'QUERETARO': 'QRO',
  'QUINTANA ROO': 'QROO', 'SAN LUIS POTOSI': 'SLP', 'SINALOA': 'SIN', 'SONORA': 'SON',
  'TABASCO': 'TAB', 'TAMAULIPAS': 'TAMS', 'TLAXCALA': 'TLAX', 'VERACRUZ': 'VER',
  'YUCATAN': 'YUC', 'ZACATECAS': 'ZAC'
};

const PALABRAS_VACIAS = ['DE', 'DEL', 'LA', 'LAS', 'LOS', 'EL', 'Y'];

/**
 * Propone una clave en MAYÚSCULAS (máx. 5 letras) a partir del nombre, sin repetir las usadas.
 * Usa la abreviatura conocida si existe; si no, las iniciales (varias palabras) o las primeras letras.
 */
export function generarClaveEstado(nombre: string, usadas: Set<string>): string {
  const limpio = nombre.normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toUpperCase().replace(/[^A-Z ]/g, ' ').replace(/\s+/g, ' ').trim();
  if (!limpio) return '';

  const nombreCorto = limpio.replace(/^ESTADO DE /, '');
  const palabras = limpio.split(' ').filter(p => !PALABRAS_VACIAS.includes(p));
  const letras = palabras.join('');

  const candidatas = [
    CLAVES_CONOCIDAS[limpio] ?? CLAVES_CONOCIDAS[nombreCorto],
    palabras.length > 1 ? palabras.map(p => p[0]).join('').slice(0, 5) : letras.slice(0, 3),
    letras.slice(0, 3), letras.slice(0, 4), letras.slice(0, 5)
  ].filter((c): c is string => !!c && c.length >= 2);

  for (const clave of candidatas) {
    if (!usadas.has(clave)) return clave;
  }
  // Todas ocupadas: base de 4 letras + un número.
  const base = (candidatas[0] ?? letras).slice(0, 4);
  for (let n = 2; n < 10; n++) {
    if (!usadas.has(base + n)) return base + n;
  }
  return base;
}

@Injectable({ providedIn: 'root' })
export class EstadosService {
  constructor(private auth: AuthService) {}

  private url = environment.apiUrl + '/items/estados';

  private filtro(busqueda: string): Record<string, string> {
    const texto = busqueda.trim();
    return texto ? { filter: JSON.stringify({ _or: [
      { estadonombre: { _icontains: texto } },
      { estadoclave: { _icontains: texto } }
    ] }) } : {};
  }

  // Combina la búsqueda por texto con un filtro extra (p. ej. el segmento elegido).
  private filtroCon(busqueda: string, extra: object | null): Record<string, string> {
    const base = this.filtro(busqueda);
    if (!extra) return base;
    const condiciones: object[] = [extra];
    if (base['filter']) condiciones.push(JSON.parse(base['filter']));
    return { filter: JSON.stringify({ _and: condiciones }) };
  }

  listado<T = EstadosDetalle>(pagina = 1, porPagina = 3, busqueda = '', campos = '*', extra: object | null = null): Observable<T[]> {
    return defer(() => this.auth.cliente.get<{ data: T[] }>(this.url, {
      params: { page: pagina, limit: porPagina, sort: 'idestado', ...this.filtroCon(busqueda, extra), fields: campos }
    })).pipe(map(response => response.data.data));
  }

  // Claves ya registradas (para no repetirlas), sin la del estado que se edita.
  clavesUsadas(excluirId?: number): Observable<Set<string>> {
    return defer(() => this.auth.cliente.get<{ data: { idestado: number; estadoclave: string }[] }>(this.url, {
      params: { fields: 'idestado,estadoclave', limit: -1 }
    })).pipe(map(response => new Set(response.data.data
      .filter(e => e.idestado !== excluirId)
      .map(e => (e.estadoclave ?? '').trim().toUpperCase()))));
  }

  detalle<T = EstadosDetalle>(id: number): Observable<T> {
    return defer(() => this.auth.cliente.get<{ data: T }>(this.url + '/' + id))
      .pipe(map(response => response.data.data));
  }

  crear(registro: EstadosGuardar): Observable<EstadosDetalle> {
    return defer(() => this.auth.cliente.post<{ data: EstadosDetalle }>(this.url, registro))
      .pipe(map(response => response.data.data));
  }

  actualizar(id: number, registro: EstadosGuardar): Observable<EstadosDetalle> {
    return defer(() => this.auth.cliente.patch<{ data: EstadosDetalle }>(this.url + '/' + id, registro))
      .pipe(map(response => response.data.data));
  }

  eliminar(id: number): Observable<void> {
    return defer(() => this.auth.cliente.delete(this.url + '/' + id)).pipe(map(() => undefined));
  }

  total(busqueda = '', extra: object | null = null): Observable<number> {
    return defer(() => this.auth.cliente.get<{ data: { count: string | number }[] }>(this.url, {
      params: { 'aggregate[count]': '*', ...this.filtroCon(busqueda, extra) }
    })).pipe(map(response => Number(response.data.data[0]?.count ?? 0)));
  }
}
