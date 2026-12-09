import { Injectable } from '@angular/core';
import { defer, map, Observable } from 'rxjs';
import { AuthService } from './auth';
import { environment } from '../../environments/environment';

export interface PaquetesdetalleGuardar {
  fkenvio: number;
  codigobarras: string | null;
  largocm: number;
  anchocm: number;
  altocm: number;
  pesokg: number;
  descripcion: string | null;
}

export interface PaquetesdetalleDetalle {
  idpaquete: number;
  fkenvio: number;
  codigobarras: string | null;
  largocm: string | number;
  anchocm: string | number;
  altocm: string | number;
  pesokg: string | number;
  descripcion: string | null;
}

@Injectable({ providedIn: 'root' })
export class PaquetesdetalleService {
  constructor(private auth: AuthService) {}

  private url = environment.apiUrl + '/items/paquetesdetalle';

  private filtro(busqueda: string): Record<string, string> {
    const texto = busqueda.trim();
    return texto ? { filter: JSON.stringify({ _or: [
      { codigobarras: { _icontains: texto } },
      { descripcion: { _icontains: texto } }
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

  listado<T = PaquetesdetalleDetalle>(pagina = 1, porPagina = 3, busqueda = '', campos = '*', extra: object | null = null): Observable<T[]> {
    return defer(() => this.auth.cliente.get<{ data: T[] }>(this.url, {
      params: { page: pagina, limit: porPagina, sort: 'idpaquete', ...this.filtroCon(busqueda, extra), fields: campos }
    })).pipe(map(response => response.data.data));
  }

  detalle<T = PaquetesdetalleDetalle>(id: number): Observable<T> {
    return defer(() => this.auth.cliente.get<{ data: T }>(this.url + '/' + id))
      .pipe(map(response => response.data.data));
  }

  crear(registro: PaquetesdetalleGuardar): Observable<PaquetesdetalleDetalle> {
    return defer(() => this.auth.cliente.post<{ data: PaquetesdetalleDetalle }>(this.url, registro))
      .pipe(map(response => response.data.data));
  }

  actualizar(id: number, registro: PaquetesdetalleGuardar): Observable<PaquetesdetalleDetalle> {
    return defer(() => this.auth.cliente.patch<{ data: PaquetesdetalleDetalle }>(this.url + '/' + id, registro))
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
