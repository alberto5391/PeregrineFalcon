import { Injectable } from '@angular/core';
import { defer, map, Observable } from 'rxjs';
import { AuthService } from './auth';
import { environment } from '../../environments/environment';

export interface ClientesGuardar {
  clinombre: string;
  cliapepat: string;
  cliapemat: string;
  cliemail: string;
  clirfc: string | null;
  clicurp: string;
  activo: boolean;
}

export interface ClientesDetalle {
  idcliente: number;
  clinombre: string;
  cliapepat: string;
  cliapemat: string;
  cliemail: string;
  clirfc: string | null;
  clicurp: string;
  activo: boolean | number;
}

@Injectable({ providedIn: 'root' })
export class ClientesService {
  constructor(private auth: AuthService) {}

  private url = environment.apiUrl + '/items/clientes';

  private filtro(busqueda: string): Record<string, string> {
    const texto = busqueda.trim();
    return texto ? { filter: JSON.stringify({ _or: [
      { clinombre: { _icontains: texto } },
      { cliapepat: { _icontains: texto } },
      { cliapemat: { _icontains: texto } },
      { cliemail: { _icontains: texto } },
      { clirfc: { _icontains: texto } },
      { clicurp: { _icontains: texto } }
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

  listado<T = ClientesDetalle>(pagina = 1, porPagina = 3, busqueda = '', campos = '*', extra: object | null = null): Observable<T[]> {
    return defer(() => this.auth.cliente.get<{ data: T[] }>(this.url, {
      params: { page: pagina, limit: porPagina, sort: 'idcliente', ...this.filtroCon(busqueda, extra), fields: campos }
    })).pipe(map(response => response.data.data));
  }

  detalle<T = ClientesDetalle>(id: number): Observable<T> {
    return defer(() => this.auth.cliente.get<{ data: T }>(this.url + '/' + id))
      .pipe(map(response => response.data.data));
  }

  crear(registro: ClientesGuardar): Observable<ClientesDetalle> {
    return defer(() => this.auth.cliente.post<{ data: ClientesDetalle }>(this.url, registro))
      .pipe(map(response => response.data.data));
  }

  actualizar(id: number, registro: ClientesGuardar): Observable<ClientesDetalle> {
    return defer(() => this.auth.cliente.patch<{ data: ClientesDetalle }>(this.url + '/' + id, registro))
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
