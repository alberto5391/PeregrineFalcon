import { Injectable } from '@angular/core';
import { defer, map, Observable } from 'rxjs';
import { AuthService } from './auth';
import { environment } from '../../environments/environment';

export interface FlotasGuardar {
  imagen?: string | null;
  VIN: string;
  placa: string;
  marca: string;
  modelo: number;
  kmactual: number;
  tipo_vehiculo: string;
  capacidadkg: number;
  estado_flota: string;
}

export interface FlotasDetalle {
  imagen?: string | null;
  idvehiculo: number;
  VIN: string;
  placa: string;
  marca: string;
  modelo: number;
  kmactual: number;
  tipo_vehiculo: string;
  capacidadkg: number;
  estado_flota: string;
}

@Injectable({ providedIn: 'root' })
export class FlotasService {
  constructor(private auth: AuthService) {}

  private url = environment.apiUrl + '/items/flotas';

  // Búsqueda por texto y, opcionalmente, solo ciertos estados.
  private filtro(busqueda: string, estados: readonly string[] = []): Record<string, string> {
    const texto = busqueda.trim();
    const condiciones: object[] = [];
    if (texto) {
      condiciones.push({ _or: [
        { VIN: { _icontains: texto } },
        { placa: { _icontains: texto } },
        { marca: { _icontains: texto } },
        { tipo_vehiculo: { _icontains: texto } },
        { estado_flota: { _icontains: texto } }
      ] });
    }
    if (estados.length) {
      condiciones.push({ estado_flota: { _in: estados } });
    }
    return condiciones.length ? { filter: JSON.stringify({ _and: condiciones }) } : {};
  }

  listado<T = FlotasDetalle>(pagina = 1, porPagina = 3, busqueda = '', estados: readonly string[] = []): Observable<T[]> {
    return defer(() => this.auth.cliente.get<{ data: T[] }>(this.url, {
      params: { page: pagina, limit: porPagina, sort: 'idvehiculo', ...this.filtro(busqueda, estados) }
    })).pipe(map(response => response.data.data));
  }

  detalle<T = FlotasDetalle>(id: number): Observable<T> {
    return defer(() => this.auth.cliente.get<{ data: T }>(this.url + '/' + id))
      .pipe(map(response => response.data.data));
  }

  crear(registro: FlotasGuardar): Observable<FlotasDetalle> {
    return defer(() => this.auth.cliente.post<{ data: FlotasDetalle }>(this.url, registro))
      .pipe(map(response => response.data.data));
  }

  actualizar(id: number, registro: FlotasGuardar): Observable<FlotasDetalle> {
    return defer(() => this.auth.cliente.patch<{ data: FlotasDetalle }>(this.url + '/' + id, registro))
      .pipe(map(response => response.data.data));
  }

  eliminar(id: number): Observable<void> {
    return defer(() => this.auth.cliente.delete(this.url + '/' + id)).pipe(map(() => undefined));
  }

  total(busqueda = '', estados: readonly string[] = []): Observable<number> {
    return defer(() => this.auth.cliente.get<{ data: { count: string | number }[] }>(this.url, {
      params: { 'aggregate[count]': '*', ...this.filtro(busqueda, estados) }
    })).pipe(map(response => Number(response.data.data[0]?.count ?? 0)));
  }
}
