// Listas predefinidas de un pago (coinciden con los ENUM de la tabla pagos).
export const METODOS_PAGO = [
  'Efectivo',
  'Tarjeta de Crédito',
  'Tarjeta de Débito',
  'Transferencia SPEI',
  'Depósito Bancario',
  'Pago en Tienda de Conveniencia'
] as const;

// En el orden en que avanza un pago.
export const ESTADOS_PAGO = ['Pendiente', 'En Proceso', 'Aprobado', 'Rechazado', 'Reembolsado', 'Cancelado'] as const;
