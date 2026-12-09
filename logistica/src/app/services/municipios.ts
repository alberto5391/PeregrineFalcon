import { Injectable } from '@angular/core';
import { defer, map, Observable } from 'rxjs';
import { AuthService } from './auth';
import { environment } from '../../environments/environment';

export interface MunicipiosGuardar {
  munnombre: string;
  munclave: string;
  fkestado: number;
  activo: boolean;
}

export interface MunicipiosDetalle {
  idmunicipio: number;
  munnombre: string;
  munclave: string;
  fkestado: number;
  activo: boolean | number;
}

/**
 * Clave de municipio de 5 caracteres en MAYÚSCULAS: prefijo del estado + consecutivo (p. ej. AGS04, BC005).
 * El prefijo es el que ya usan los municipios de ese estado; si no hay, las 3 primeras letras de la clave del estado.
 */
export function generarClaveMunicipio(
  claveEstado: string,
  municipiosDelEstado: string[],
  usadas: Set<string>
): string {
  const prefijos = municipiosDelEstado
    .map(c => (c.match(/^[A-Z]+/) ?? [''])[0])
    .filter(Boolean);
  const prefijo = (prefijos[0] ?? claveEstado.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 3)).slice(0, 4);
  if (!prefijo) return '';

  const digitos = 5 - prefijo.length;
  const numeros = municipiosDelEstado
    .filter(c => c.startsWith(prefijo))
    .map(c => Number(c.slice(prefijo.length)) || 0);
  let n = Math.max(0, ...numeros) + 1;
  const tope = Math.pow(10, digitos);

  for (let intentos = 0; intentos < tope; intentos++, n++) {
    const clave = prefijo + String(n % tope || 1).padStart(digitos, '0');
    if (!usadas.has(clave)) return clave;
  }
  return '';
}

@Injectable({ providedIn: 'root' })
export class MunicipiosService {
  constructor(private auth: AuthService) {}

  private url = environment.apiUrl + '/items/municipios';

  private filtro(busqueda: string): Record<string, string> {
    const texto = busqueda.trim();
    return texto ? { filter: JSON.stringify({ _or: [
      { munnombre: { _icontains: texto } },
      { munclave: { _icontains: texto } }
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

  listado<T = MunicipiosDetalle>(pagina = 1, porPagina = 3, busqueda = '', campos = '*', extra: object | null = null): Observable<T[]> {
    return defer(() => this.auth.cliente.get<{ data: T[] }>(this.url, {
      params: { page: pagina, limit: porPagina, sort: 'idmunicipio', ...this.filtroCon(busqueda, extra), fields: campos }
    })).pipe(map(response => response.data.data));
  }

  // Claves de todos los municipios con su estado (para generar la siguiente sin repetir).
  claves(): Observable<{ idmunicipio: number; munclave: string; fkestado: number }[]> {
    return defer(() => this.auth.cliente.get<{ data: { idmunicipio: number; munclave: string; fkestado: number }[] }>(this.url, {
      params: { fields: 'idmunicipio,munclave,fkestado', limit: -1 }
    })).pipe(map(response => response.data.data));
  }

  detalle<T = MunicipiosDetalle>(id: number): Observable<T> {
    return defer(() => this.auth.cliente.get<{ data: T }>(this.url + '/' + id))
      .pipe(map(response => response.data.data));
  }

  crear(registro: MunicipiosGuardar): Observable<MunicipiosDetalle> {
    return defer(() => this.auth.cliente.post<{ data: MunicipiosDetalle }>(this.url, registro))
      .pipe(map(response => response.data.data));
  }

  actualizar(id: number, registro: MunicipiosGuardar): Observable<MunicipiosDetalle> {
    return defer(() => this.auth.cliente.patch<{ data: MunicipiosDetalle }>(this.url + '/' + id, registro))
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
