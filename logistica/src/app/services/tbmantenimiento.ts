import { Injectable } from '@angular/core';
import { defer, map, Observable } from 'rxjs';
import { AuthService } from './auth';
import { environment } from '../../environments/environment';

export interface TbmantenimientoGuardar {
  imagen?: string | null;
  fkvehiculo: number;
  tipo_servicio: string;
  descripcion: string;
  tallernombre: string | null;
  costo: number;
  fechaingreso: string;
  fechasalida: string | null;
  kmalservicio: number;
}

export interface TbmantenimientoDetalle {
  imagen?: string | null;
  idmantenimiento: number;
  fkvehiculo: number;
  tipo_servicio: string;
  descripcion: string;
  tallernombre: string | null;
  costo: string | number;
  fechaingreso: string;
  fechasalida: string | null;
  kmalservicio: number;
}

@Injectable({ providedIn: 'root' })
export class TbmantenimientoService {
  constructor(private auth: AuthService) {}

  private url = environment.apiUrl + '/items/tbmantenimiento';

  private filtro(busqueda: string): Record<string, string> {
    const texto = busqueda.trim();
    return texto ? { filter: JSON.stringify({ _or: [
      { tipo_servicio: { _icontains: texto } },
      { descripcion: { _icontains: texto } },
      { tallernombre: { _icontains: texto } }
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

  listado<T = TbmantenimientoDetalle>(pagina = 1, porPagina = 3, busqueda = '', campos = '*', extra: object | null = null): Observable<T[]> {
    return defer(() => this.auth.cliente.get<{ data: T[] }>(this.url, {
      params: { page: pagina, limit: porPagina, sort: 'idmantenimiento', ...this.filtroCon(busqueda, extra), fields: campos }
    })).pipe(map(response => response.data.data));
  }

  detalle<T = TbmantenimientoDetalle>(id: number): Observable<T> {
    return defer(() => this.auth.cliente.get<{ data: T }>(this.url + '/' + id))
      .pipe(map(response => response.data.data));
  }

  crear(registro: TbmantenimientoGuardar): Observable<TbmantenimientoDetalle> {
    return defer(() => this.auth.cliente.post<{ data: TbmantenimientoDetalle }>(this.url, registro))
      .pipe(map(response => response.data.data));
  }

  actualizar(id: number, registro: TbmantenimientoGuardar): Observable<TbmantenimientoDetalle> {
    return defer(() => this.auth.cliente.patch<{ data: TbmantenimientoDetalle }>(this.url + '/' + id, registro))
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
