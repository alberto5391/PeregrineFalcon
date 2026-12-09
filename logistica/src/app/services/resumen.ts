import { Injectable } from '@angular/core';
import { AuthService } from './auth';
import { ESTADOS_ENVIO, GRUPOS_ESTADO } from './estados-envio';
import { ESTADOS_FLOTA, GRUPOS_FLOTA } from './estados-flota';

export interface ConteoEstado { estado: string; total: number; }
export interface Resumen {
  envios: number; entregados: number; enCamino: number; conProblema: number;
  vehiculos: number; disponibles: number; enTaller: number;
  choferesActivos: number;
  incidenciasAbiertas: number;
  cobrado: number; porCobrar: number;
  enviosPorEstado: ConteoEstado[];
  flotaPorEstado: ConteoEstado[];
}

type Grupo = Record<string, string | number | null> & { count: number | string };

// Ordena según el flujo del proceso (no por cantidad); los valores desconocidos van al final.
function ordenarPor(lista: ConteoEstado[], orden: readonly string[]): ConteoEstado[] {
  const pos = (e: string) => { const i = orden.indexOf(e); return i < 0 ? orden.length : i; };
  return [...lista].sort((a, b) => pos(a.estado) - pos(b.estado));
}

@Injectable({ providedIn: 'root' })
export class ResumenService {
  constructor(private auth: AuthService) {}

  // Cuenta registros agrupados por un campo, sin descargar los registros.
  private async agrupar(coleccion: string, campo: string): Promise<ConteoEstado[]> {
    const r = await this.auth.cliente.get<{ data: Grupo[] }>('/items/' + coleccion, {
      params: { 'aggregate[count]': '*', 'groupBy[]': campo }
    });
    return r.data.data
      .map(g => ({ estado: String(g[campo] ?? 'Sin estado'), total: Number(g.count) }))
      .sort((a, b) => b.total - a.total);
  }

  // Suma de montos de pagos con ciertos estados.
  private async sumarPagos(estados: string[]): Promise<number> {
    const r = await this.auth.cliente.get<{ data: { sum: { monto: number | string | null } }[] }>('/items/pagos', {
      params: { 'aggregate[sum]': 'monto', filter: JSON.stringify({ estado_pago: { _in: estados } }) }
    });
    return Number(r.data.data[0]?.sum?.monto ?? 0);
  }

  async consultar(): Promise<Resumen> {
    const [envios, flota, incidencias, choferes, cobrado, porCobrar] = await Promise.all([
      this.agrupar('envios', 'estado_actual'),
      this.agrupar('flotas', 'estado_flota'),
      this.agrupar('incidencias', 'estado_incidencia'),
      this.auth.cliente.get<{ data: { count: number | string }[] }>('/items/choferes', {
        params: { 'aggregate[count]': '*', 'filter[activo][_eq]': true }
      }),
      this.sumarPagos(['Aprobado']),
      this.sumarPagos(['Pendiente', 'En Proceso'])
    ]);
    const suma = (lista: ConteoEstado[]) => lista.reduce((t, e) => t + e.total, 0);
    const contar = (lista: ConteoEstado[], estados: readonly string[]) =>
      lista.filter(e => estados.includes(e.estado)).reduce((t, e) => t + e.total, 0);
    const grupoEnvio = (clave: string) => GRUPOS_ESTADO.find(g => g.clave === clave)?.estados ?? [];
    const grupoFlota = (clave: string) => GRUPOS_FLOTA.find(g => g.clave === clave)?.estados ?? [];
    return {
      envios: suma(envios),
      entregados: contar(envios, grupoEnvio('entregados')),
      enCamino: contar(envios, grupoEnvio('camino')),
      conProblema: contar(envios, grupoEnvio('problemas')),
      vehiculos: suma(flota),
      disponibles: contar(flota, grupoFlota('disponibles')),
      enTaller: contar(flota, grupoFlota('taller')),
      choferesActivos: Number(choferes.data.data[0]?.count ?? 0),
      incidenciasAbiertas: suma(incidencias) - contar(incidencias, ['Cerrada', 'Resuelta']),
      cobrado, porCobrar,
      enviosPorEstado: ordenarPor(envios, ESTADOS_ENVIO),
      flotaPorEstado: ordenarPor(flota, ESTADOS_FLOTA)
    };
  }
}
