// Listas predefinidas de una incidencia (coinciden con los ENUM de la tabla incidencias).
export const TIPOS_INCIDENCIA = [
  'Retraso en la Entrega',
  'Destinatario Ausente',
  'Dirección Incorrecta',
  'Rechazo del Destinatario',
  'Paquete Dañado',
  'Paquete Extraviado',
  'Robo',
  'Avería del Vehículo',
  'Accidente Vial',
  'Clima Adverso',
  'Otro'
] as const;

// De menor a mayor.
export const NIVELES_GRAVEDAD = ['Baja', 'Media', 'Alta', 'Crítica'] as const;

// En el orden en que avanza una incidencia.
export const ESTADOS_INCIDENCIA = ['Abierta', 'En Investigación', 'En Proceso', 'Resuelta', 'Cerrada'] as const;
