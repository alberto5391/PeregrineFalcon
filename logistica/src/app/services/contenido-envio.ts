/** Listas predefinidas del contenido de un envío (coinciden con los ENUM de la tabla envios). */
export const CATEGORIAS_PAQUETE = [
  'Electrónica y Computación',
  'Ropa y Calzado',
  'Alimentos y Bebidas',
  'Hogar y Muebles',
  'Farmacia y Salud',
  'Herramientas y Ferretería',
  'Automotriz y Refacciones',
  'Deportes y Aire Libre',
  'Papelería y Oficina',
  'Documentos',
  'Juguetes y Bebés',
  'Otros'
] as const;

export const TIPOS_CUIDADO = [
  'Estándar / Sin Cuidados Especiales',
  'Frágil - Manejo Delicado',
  'Mantener en Refrigeración (2°C a 8°C)',
  'Congelación (-18°C o menor)',
  'Mantener en Lugar Seco / Proteger de Humedad',
  'Proteger de la Luz Solar Directa',
  'Material Peligroso / Inflamable',
  'Este Lado Hacia Arriba'
] as const;
