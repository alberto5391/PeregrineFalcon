import { Injectable } from '@angular/core';
import { defer, map, Observable } from 'rxjs';
import { AuthService } from './auth';
import { environment } from '../../environments/environment';

export interface ChoferesGuardar {
  imagen?: string | null;
  nombrechofer: string;
  apellidopat: string;
  apellidomat: string;
  numlicencia: string;
  vigencialicencia: string;
  activo: boolean;
  // Manual 14: alta (lista) o edición (create/delete) de la relación M2M.
  vehiculos?: { flotas_id: number }[] | { create: { flotas_id: number }[]; delete: number[] };
}

// Fila de la tabla de unión choferes_flotas con los datos del vehículo.
export interface ChoferVehiculo {
  id: number;
  flotas_id: { idvehiculo: number; placa: string; marca: string };
}

export interface ChoferesDetalle {
  imagen?: string | null;
  idchofer: number;
  nombrechofer: string;
  apellidopat: string;
  apellidomat: string;
  numlicencia: string;
  vigencialicencia: string;
  activo: boolean | number;
  vehiculos?: ChoferVehiculo[];
}

@Injectable({ providedIn: 'root' })
export class ChoferesService {
  constructor(private auth: AuthService) {}

  private url = environment.apiUrl + '/items/choferes';

  private filtro(busqueda: string): Record<string, string> {
    const texto = busqueda.trim();
    return texto ? { filter: JSON.stringify({ _or: [
      { nombrechofer: { _icontains: texto } },
      { apellidopat: { _icontains: texto } },
      { apellidomat: { _icontains: texto } },
      { numlicencia: { _icontains: texto } }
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

  listado<T = ChoferesDetalle>(pagina = 1, porPagina = 3, busqueda = '', campos = '*', extra: object | null = null): Observable<T[]> {
    return defer(() => this.auth.cliente.get<{ data: T[] }>(this.url, {
      params: { page: pagina, limit: porPagina, sort: 'idchofer', ...this.filtroCon(busqueda, extra), fields: campos }
    })).pipe(map(response => response.data.data));
  }

  detalle<T = ChoferesDetalle>(id: number): Observable<T> {
    // Pide el ID de cada fila de unión y los datos del vehículo relacionado.
    return defer(() => this.auth.cliente.get<{ data: T }>(this.url + '/' + id, { params: { fields: '*,vehiculos.id,vehiculos.flotas_id.idvehiculo,vehiculos.flotas_id.placa,vehiculos.flotas_id.marca' } }))
      .pipe(map(response => response.data.data));
  }

  crear(registro: ChoferesGuardar): Observable<ChoferesDetalle> {
    return defer(() => this.auth.cliente.post<{ data: ChoferesDetalle }>(this.url, registro))
      .pipe(map(response => response.data.data));
  }

  actualizar(id: number, registro: ChoferesGuardar): Observable<ChoferesDetalle> {
    return defer(() => this.auth.cliente.patch<{ data: ChoferesDetalle }>(this.url + '/' + id, registro))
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
