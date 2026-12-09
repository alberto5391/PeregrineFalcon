// Listas predefinidas de mantenimiento e inventario (coinciden con los ENUM de la BD).
export const TIPOS_SERVICIO = [
  'Preventivo',
  'Correctivo',
  'Afinación',
  'Cambio de Aceite',
  'Frenos',
  'Llantas',
  'Suspensión',
  'Motor',
  'Transmisión',
  'Eléctrico',
  'Hojalatería y Pintura',
  'Verificación Vehicular',
  'Otro'
] as const;

// En el orden en que un paquete pasa por la sucursal.
export const ESTADOS_PAQUETE_ALMACEN = [
  'Recibido',
  'Clasificado',
  'En almacén',
  'Empacado',
  'En tránsito',
  'En reparto',
  'Entregado',
  'Retenido',
  'Devuelto'
] as const;
