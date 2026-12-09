import { Injectable } from '@angular/core';
import { defer, map, Observable } from 'rxjs';
import { AuthService } from './auth';
import { environment } from '../../environments/environment';

export interface HistorialrastreoGuardar {
  fkenvio: number;
  estado: string;
  fksucursal: number | null;
  ubicacion: string | null;
  comentarios: string | null;
  fechaevento: string;
}

export interface HistorialrastreoDetalle {
  idhistorial: number;
  fkenvio: number;
  estado: string;
  fksucursal: number | null;
  ubicacion: string | null;
  comentarios: string | null;
  fechaevento: string;
}

@Injectable({ providedIn: 'root' })
export class HistorialrastreoService {
  constructor(private auth: AuthService) {}

  private url = environment.apiUrl + '/items/historialrastreo';

  private filtro(busqueda: string): Record<string, string> {
    const texto = busqueda.trim();
    return texto ? { filter: JSON.stringify({ _or: [
      { estado: { _icontains: texto } },
      { ubicacion: { _icontains: texto } },
      { comentarios: { _icontains: texto } }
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

  listado<T = HistorialrastreoDetalle>(pagina = 1, porPagina = 3, busqueda = '', campos = '*', extra: object | null = null): Observable<T[]> {
    return defer(() => this.auth.cliente.get<{ data: T[] }>(this.url, {
      params: { page: pagina, limit: porPagina, sort: '-fechaevento,-idhistorial', ...this.filtroCon(busqueda, extra), fields: campos }
    })).pipe(map(response => response.data.data));
  }

  detalle<T = HistorialrastreoDetalle>(id: number): Observable<T> {
    return defer(() => this.auth.cliente.get<{ data: T }>(this.url + '/' + id))
      .pipe(map(response => response.data.data));
  }

  crear(registro: HistorialrastreoGuardar): Observable<HistorialrastreoDetalle> {
    return defer(() => this.auth.cliente.post<{ data: HistorialrastreoDetalle }>(this.url, registro))
      .pipe(map(response => response.data.data));
  }

  actualizar(id: number, registro: HistorialrastreoGuardar): Observable<HistorialrastreoDetalle> {
    return defer(() => this.auth.cliente.patch<{ data: HistorialrastreoDetalle }>(this.url + '/' + id, registro))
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
