// Estados válidos de un envío. Deben coincidir con el ENUM de MariaDB
// (envios.estado_actual e historialrastreo.estado).
export const ESTADOS_ENVIO = [
  'Pendiente de Preparación',
  'Empacado',
  'Listo para Recolección',
  'En Centro de Distribución',
  'En Tránsito',
  'En Ruta de Entrega',
  'Intento Fallido de Entrega',
  'Entregado',
  'Devuelto',
  'Cancelado'
] as const;

export type EstadoEnvio = typeof ESTADOS_ENVIO[number];

// Grupos para filtrar listados. "todos" no filtra.
export interface GrupoEstado {
  clave: string;
  texto: string;
  icono: string;
  estados: readonly EstadoEnvio[];
}

export const GRUPOS_ESTADO: GrupoEstado[] = [
  { clave: 'todos', texto: 'Todos', icono: 'apps-outline', estados: [] },
  { clave: 'preparacion', texto: 'Preparación', icono: 'cube-outline',
    estados: ['Pendiente de Preparación', 'Empacado', 'Listo para Recolección'] },
  { clave: 'camino', texto: 'En camino', icono: 'car-outline',
    estados: ['En Centro de Distribución', 'En Tránsito', 'En Ruta de Entrega'] },
  { clave: 'entregados', texto: 'Entregados', icono: 'checkmark-done-outline', estados: ['Entregado'] },
  { clave: 'problemas', texto: 'Con problema', icono: 'alert-circle-outline',
    estados: ['Intento Fallido de Entrega', 'Devuelto', 'Cancelado'] }
];

// Color de Ionic para mostrar un estado.
export function colorEstadoEnvio(estado: string): string {
  const grupo = GRUPOS_ESTADO.find(g => g.clave !== 'todos' && (g.estados as readonly string[]).includes(estado));
  switch (grupo?.clave) {
    case 'preparacion': return 'medium';
    case 'camino': return 'tertiary';
    case 'entregados': return 'success';
    case 'problemas': return 'danger';
    default: return 'medium';
  }
}
