import { Injectable } from '@angular/core';
import { defer, map, Observable } from 'rxjs';
import { AuthService } from './auth';
import { environment } from '../../environments/environment';

// ---- Manual 19: un envío (encabezado) con varios paquetes (renglones) ----
export interface Paquete {
  idpaquete: number;
  codigobarras: string | null;
  largocm: string;
  anchocm: string;
  altocm: string;
  pesokg: string;
  descripcion: string | null;
}
export interface PaqueteGuardar {
  idpaquete?: number;
  codigobarras: string | null;
  largocm: string;
  anchocm: string;
  altocm: string;
  pesokg: string;
  descripcion: string | null;
}
export type PaquetesCambios = { create: PaqueteGuardar[]; update: PaqueteGuardar[]; delete: number[] };

const DECIMAL = /^\d{1,6}(\.\d{1,2})?$/;

// Los totales se calculan con centésimas enteras para evitar errores de redondeo.
export function centesimas(valor: string | number): number {
  const texto = String(valor);
  if (!DECIMAL.test(texto)) throw new Error('Valor decimal inválido.');
  const [entero, decimal = ''] = texto.split('.');
  return Number(entero) * 100 + Number(decimal.padEnd(2, '0'));
}
export function pesoTotal(paquetes: { pesokg: string | number }[]): number {
  return paquetes.reduce((total, p) => total + centesimas(p.pesokg), 0);
}
// Volumen en m³ de un paquete (cm³ / 1,000,000).
export function volumen(p: { largocm: string | number; anchocm: string | number; altocm: string | number }): number {
  return (centesimas(p.largocm) * centesimas(p.anchocm) * centesimas(p.altocm)) / 1e12;
}
export function volumenTotal(paquetes: { largocm: string | number; anchocm: string | number; altocm: string | number }[]): number {
  return paquetes.reduce((total, p) => total + volumen(p), 0);
}
export function decimales(valor: number): string { return (valor / 100).toFixed(2); }

export interface EnviosGuardar {
  paquetes?: PaqueteGuardar[] | PaquetesCambios;
  imagen?: string | null;
  numeroguia: string;
  fkcliente: number;
  fkdireccionorigen: number;
  fkdirecciondestino: number;
  categoria_paquete: string;
  tipo_cuidado: string;
  estado_actual: string;
  fkvehiculo: number | null;
  fkchofer: number | null;
  costoenvio: number;
  fechadeentrega: string | null;
}

export interface EnviosDetalle {
  paquetes?: Paquete[];
  imagen?: string | null;
  idenvio: number;
  numeroguia: string;
  fkcliente: number;
  fkdireccionorigen: number;
  fkdirecciondestino: number;
  categoria_paquete: string;
  tipo_cuidado: string;
  estado_actual: string;
  fkvehiculo: number | null;
  fkchofer: number | null;
  costoenvio: string | number;
  fechadeentrega: string | null;
}

@Injectable({ providedIn: 'root' })
export class EnviosService {
  constructor(private auth: AuthService) {}

  private url = environment.apiUrl + '/items/envios';

  // ---- Número de guía aleatorio y único ----
  // Sin caracteres que se confunden al leerlos o dictarlos (0/O, 1/I/L).
  private static readonly ALFABETO_GUIA = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

  // "LG" + 8 caracteres aleatorios = 10 (el máximo de la columna numeroguia).
  private guiaAleatoria(): string {
    const valores = new Uint32Array(8);
    crypto.getRandomValues(valores);
    const a = EnviosService.ALFABETO_GUIA;
    return 'LG' + Array.from(valores, v => a[v % a.length]).join('');
  }

  async guiaExiste(guia: string): Promise<boolean> {
    const r = await this.auth.cliente.get<{ data: { count: string | number }[] }>(this.url, {
      params: { 'aggregate[count]': '*', filter: JSON.stringify({ numeroguia: { _eq: guia } }) }
    });
    return Number(r.data.data[0]?.count ?? 0) > 0;
  }

  // Genera guías hasta encontrar una libre (con 31^8 combinaciones casi siempre basta un intento).
  async generarGuia(): Promise<string> {
    for (let intento = 0; intento < 10; intento++) {
      const guia = this.guiaAleatoria();
      if (!(await this.guiaExiste(guia))) return guia;
    }
    throw new Error('No fue posible generar un número de guía único. Intenta de nuevo.');
  }

  // Búsqueda por texto y, opcionalmente, solo ciertos estados.
  private filtro(busqueda: string, estados: readonly string[] = []): Record<string, string> {
    const texto = busqueda.trim();
    const condiciones: object[] = [];
    if (texto) {
      condiciones.push({ _or: [
        { numeroguia: { _icontains: texto } },
        { categoria_paquete: { _icontains: texto } },
        { tipo_cuidado: { _icontains: texto } },
        { estado_actual: { _icontains: texto } },
        { fkcliente: { clinombre: { _icontains: texto } } },
        { fkcliente: { cliapepat: { _icontains: texto } } }
      ] });
    }
    if (estados.length) {
      condiciones.push({ estado_actual: { _in: estados } });
    }
    return condiciones.length ? { filter: JSON.stringify({ _and: condiciones }) } : {};
  }

  listado<T = EnviosDetalle>(pagina = 1, porPagina = 3, busqueda = '', estados: readonly string[] = []): Observable<T[]> {
    return defer(() => this.auth.cliente.get<{ data: T[] }>(this.url, {
      params: {
        page: pagina, limit: porPagina, sort: '-fechadeenvio,-idenvio', ...this.filtro(busqueda, estados),
        // Solo lo necesario de cada paquete y del cliente para la tarjeta del listado.
        fields: '*,paquetes.idpaquete,paquetes.pesokg,fkcliente.clinombre,fkcliente.cliapepat'
      }
    })).pipe(map(response => response.data.data));
  }

  detalle<T = EnviosDetalle>(id: number): Observable<T> {
    return defer(() => this.auth.cliente.get<{ data: T }>(this.url + '/' + id, {
      params: { fields: '*,paquetes.idpaquete,paquetes.codigobarras,paquetes.largocm,paquetes.anchocm,paquetes.altocm,paquetes.pesokg,paquetes.descripcion' }
    })).pipe(map(response => response.data.data));
  }

  // Valida los renglones y arma un solo POST/PATCH anidado con sus paquetes.
  prepararPaquetes(paquetes: PaqueteGuardar[], esEdicion: boolean, anteriores: number[]): PaqueteGuardar[] | PaquetesCambios {
    if (!paquetes.length) throw new Error('Agrega al menos un paquete.');
    const codigos = paquetes.map(p => p.codigobarras).filter(Boolean);
    if (new Set(codigos).size !== codigos.length) throw new Error('Cada código de barras debe aparecer una sola vez.');
    for (const p of paquetes) {
      for (const valor of [p.largocm, p.anchocm, p.altocm, p.pesokg]) {
        if (centesimas(valor) <= 0) throw new Error('Medidas y peso deben ser mayores que cero.');
      }
    }
    if (!esEdicion) return paquetes.map(({ idpaquete, ...p }) => p);
    return {
      create: paquetes.filter(p => !p.idpaquete).map(({ idpaquete, ...p }) => p),
      update: paquetes.filter(p => !!p.idpaquete),
      delete: anteriores.filter(id => !paquetes.some(p => p.idpaquete === id))
    };
  }

  crear(registro: EnviosGuardar): Observable<EnviosDetalle> {
    return defer(() => this.auth.cliente.post<{ data: EnviosDetalle }>(this.url, registro))
      .pipe(map(response => response.data.data));
  }

  actualizar(id: number, registro: EnviosGuardar): Observable<EnviosDetalle> {
    return defer(() => this.auth.cliente.patch<{ data: EnviosDetalle }>(this.url + '/' + id, registro))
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
