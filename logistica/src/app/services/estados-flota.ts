// Estados de una unidad de la flota y sus grupos para filtrar y colorear.
export const ESTADOS_FLOTA = [
  'Disponible',
  'Asignado',
  'En Ruta',
  'En Mantenimiento Preventivo',
  'En Taller Mecánico',
  'En Espera de Refacciones',
  'Fuera de Servicio'
] as const;

export interface GrupoFlota {
  clave: string;
  texto: string;
  icono: string;
  color: string;
  estados: readonly string[];
}

export const GRUPOS_FLOTA: GrupoFlota[] = [
  { clave: 'todos', texto: 'Todos', icono: 'apps-outline', color: 'medium', estados: [] },
  { clave: 'disponibles', texto: 'Disponibles', icono: 'checkmark-circle-outline', color: 'success',
    estados: ['Disponible'] },
  { clave: 'operando', texto: 'En operación', icono: 'navigate-outline', color: 'tertiary',
    estados: ['Asignado', 'En Ruta'] },
  { clave: 'taller', texto: 'En taller', icono: 'construct-outline', color: 'warning',
    estados: ['En Mantenimiento Preventivo', 'En Taller Mecánico', 'En Espera de Refacciones'] },
  { clave: 'fuera', texto: 'Fuera de servicio', icono: 'close-circle-outline', color: 'danger',
    estados: ['Fuera de Servicio'] }
];

export function colorEstadoFlota(estado: string): string {
  return GRUPOS_FLOTA.find(g => g.clave !== 'todos' && g.estados.includes(estado))?.color ?? 'medium';
}

// Tipos de vehículo de carga, del más pequeño al más grande, con su capacidad típica (kg).
// Coinciden con el ENUM flotas.tipo_vehiculo.
export const TIPOS_VEHICULO = [
  { tipo: 'Motocicleta de Reparto', capacidad: 30, icono: 'bicycle-outline' },
  { tipo: 'Automóvil de Reparto', capacidad: 450, icono: 'car-sport-outline' },
  { tipo: 'Pick-up Ligera', capacidad: 800, icono: 'car-outline' },
  { tipo: 'Pick-up Mediana', capacidad: 1200, icono: 'car-outline' },
  { tipo: 'Van de Carga', capacidad: 1500, icono: 'bus-outline' },
  { tipo: 'Camión Ligero (3.5 Ton)', capacidad: 3500, icono: 'bus-outline' },
  { tipo: 'Camión Refrigerado (3.5 Ton)', capacidad: 3500, icono: 'snow-outline' },
  { tipo: 'Camión Rabón', capacidad: 8000, icono: 'bus-outline' },
  { tipo: 'Camión Torton', capacidad: 15000, icono: 'bus-outline' },
  { tipo: 'Tractocamión (Tráiler)', capacidad: 30000, icono: 'bus-outline' }
] as const;

export function iconoVehiculo(tipo: string): string {
  return TIPOS_VEHICULO.find(t => t.tipo === tipo)?.icono ?? 'car-sport-outline';
}
