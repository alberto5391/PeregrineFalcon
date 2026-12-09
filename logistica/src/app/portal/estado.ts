// Utilidades compartidas por las pantallas del portal de clientes.

// 0 = recibido, 1 = en camino, 2 = entregado.
export function pasoEstado(estado: string): number {
  const e = estado.toLowerCase();
  if (e.includes('entregado') && !e.includes('fallido')) return 2;
  if (e.includes('pendiente') || e.includes('empacado') || e.includes('preparación')) return 0;
  return 1;
}

export function conProblema(estado: string): boolean {
  const e = estado.toLowerCase();
  return e.includes('fallido') || e.includes('devuel') || e.includes('cancel') || e.includes('retenido');
}

export function colorEstado(estado: string): string {
  if (conProblema(estado)) return 'danger';
  return ['medium', 'tertiary', 'success'][pasoEstado(estado)];
}
