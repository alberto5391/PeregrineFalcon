// Filtros rápidos (segmentos) de los listados. `filtro` es un filtro de Directus; null = todos.
import { GRUPOS_ESTADO } from './estados-envio';

export interface FiltroLista {
  clave: string;
  texto: string;
  icono: string;
  filtro: object | null;
}

const TODOS: FiltroLista = { clave: 'todos', texto: 'Todos', icono: 'apps-outline', filtro: null };
const TODAS: FiltroLista = { ...TODOS, texto: 'Todas' };

export const FILTROS_PAQUETES: FiltroLista[] = [
  TODOS,
  { clave: 'ligeros', texto: 'Ligeros (< 5 kg)', icono: 'leaf-outline', filtro: { pesokg: { _lt: 5 } } },
  { clave: 'medianos', texto: 'Medianos (5-20 kg)', icono: 'cube-outline', filtro: { pesokg: { _between: [5, 20] } } },
  { clave: 'pesados', texto: 'Pesados (> 20 kg)', icono: 'barbell-outline', filtro: { pesokg: { _gt: 20 } } }
];

// Mismos grupos que el listado de envíos, aplicados al estado del evento.
export const FILTROS_HISTORIAL: FiltroLista[] = GRUPOS_ESTADO.map(g => ({
  clave: g.clave, texto: g.texto, icono: g.icono,
  filtro: g.estados.length ? { estado: { _in: g.estados } } : null
}));

export const FILTROS_INCIDENCIAS: FiltroLista[] = [
  TODAS,
  { clave: 'abiertas', texto: 'Abiertas', icono: 'alert-circle-outline', filtro: { estado_incidencia: { _eq: 'Abierta' } } },
  { clave: 'proceso', texto: 'En proceso', icono: 'hourglass-outline', filtro: { estado_incidencia: { _in: ['En Investigación', 'En Proceso'] } } },
  { clave: 'resueltas', texto: 'Resueltas', icono: 'checkmark-done-outline', filtro: { estado_incidencia: { _in: ['Resuelta', 'Cerrada'] } } }
];

export const FILTROS_PAGOS: FiltroLista[] = [
  TODOS,
  { clave: 'aprobados', texto: 'Aprobados', icono: 'checkmark-circle-outline', filtro: { estado_pago: { _eq: 'Aprobado' } } },
  { clave: 'pendientes', texto: 'Pendientes', icono: 'hourglass-outline', filtro: { estado_pago: { _in: ['Pendiente', 'En Proceso'] } } },
  { clave: 'rechazados', texto: 'Rechazados', icono: 'close-circle-outline', filtro: { estado_pago: { _in: ['Rechazado', 'Cancelado'] } } }
];

export const FILTROS_MANTENIMIENTO: FiltroLista[] = [
  TODOS,
  { clave: 'taller', texto: 'En taller', icono: 'construct-outline', filtro: { fechasalida: { _null: true } } },
  { clave: 'terminados', texto: 'Terminados', icono: 'checkmark-done-outline', filtro: { fechasalida: { _nnull: true } } },
  { clave: 'preventivos', texto: 'Preventivos', icono: 'shield-checkmark-outline', filtro: { tipo_servicio: { _eq: 'Preventivo' } } },
  { clave: 'correctivos', texto: 'Correctivos', icono: 'hammer-outline', filtro: { tipo_servicio: { _neq: 'Preventivo' } } }
];

export const FILTROS_INVENTARIO: FiltroLista[] = [
  TODOS,
  { clave: 'almacen', texto: 'En almacén', icono: 'file-tray-stacked-outline', filtro: { fechasalida: { _null: true } } },
  { clave: 'despachados', texto: 'Despachados', icono: 'exit-outline', filtro: { fechasalida: { _nnull: true } } },
  { clave: 'retenidos', texto: 'Retenidos', icono: 'alert-circle-outline', filtro: { estado_paquete: { _eq: 'Retenido' } } }
];

export const FILTROS_CLIENTES: FiltroLista[] = [
  TODOS,
  { clave: 'activos', texto: 'Activos', icono: 'checkmark-circle-outline', filtro: { activo: { _eq: true } } },
  { clave: 'inactivos', texto: 'Inactivos', icono: 'pause-circle-outline', filtro: { activo: { _eq: false } } },
  { clave: 'recientes', texto: 'Nuevos (30 días)', icono: 'sparkles-outline', filtro: { fecha: { _gte: '$NOW(-30 days)' } } }
];

export const FILTROS_TELEFONOS: FiltroLista[] = [
  TODOS,
  { clave: 'moviles', texto: 'Móviles', icono: 'phone-portrait-outline', filtro: { tipo_telefono: { _in: ['Móvil', 'WhatsApp', 'Personal'] } } },
  { clave: 'fijos', texto: 'Fijos', icono: 'call-outline', filtro: { tipo_telefono: { _in: ['Casa', 'Oficina', 'Trabajo'] } } },
  { clave: 'emergencia', texto: 'Emergencia', icono: 'medkit-outline', filtro: { tipo_telefono: { _eq: 'Emergencia' } } }
];

export const FILTROS_DIRECCIONES: FiltroLista[] = [
  TODAS,
  { clave: 'casa', texto: 'Casa', icono: 'home-outline', filtro: { tipo_domicilio: { _in: ['Casa', 'Departamento', 'Casa de Descanso'] } } },
  { clave: 'trabajo', texto: 'Trabajo', icono: 'business-outline', filtro: { tipo_domicilio: { _in: ['Oficina', 'Trabajo', 'Local Comercial'] } } },
  { clave: 'fiscal', texto: 'Fiscal', icono: 'document-text-outline', filtro: { tipo_domicilio: { _eq: 'Fiscal' } } },
  { clave: 'bodega', texto: 'Bodega', icono: 'cube-outline', filtro: { tipo_domicilio: { _eq: 'Bodega' } } }
];

export const FILTROS_CHOFERES: FiltroLista[] = [
  TODOS,
  { clave: 'vigente', texto: 'Licencia vigente', icono: 'checkmark-circle-outline', filtro: { vigencialicencia: { _gt: '$NOW(+60 days)' } } },
  { clave: 'porvencer', texto: 'Por vencer', icono: 'hourglass-outline', filtro: { vigencialicencia: { _between: ['$NOW', '$NOW(+60 days)'] } } },
  { clave: 'vencida', texto: 'Vencida', icono: 'alert-circle-outline', filtro: { vigencialicencia: { _lt: '$NOW' } } },
  { clave: 'inactivos', texto: 'Inactivos', icono: 'pause-circle-outline', filtro: { activo: { _eq: false } } }
];

export const FILTROS_SUCURSALES: FiltroLista[] = [
  TODAS,
  { clave: 'centros', texto: 'Centros y almacenes', icono: 'cube-outline', filtro: { tipo_sucursal: { _in: ['Centro de Distribución (CEDIS)', 'Hub Logístico', 'Centro de Clasificación', 'Almacén Regional', 'Centro de Devoluciones'] } } },
  { clave: 'atencion', texto: 'Atención a clientes', icono: 'storefront-outline', filtro: { tipo_sucursal: { _in: ['Sucursal Operativa', 'Punto de Entrega / Mostrador'] } } },
  { clave: 'corporativo', texto: 'Corporativo', icono: 'business-outline', filtro: { tipo_sucursal: { _eq: 'Matriz / Corporativo' } } },
  { clave: 'inactivas', texto: 'Inactivas', icono: 'pause-circle-outline', filtro: { activo: { _eq: false } } }
];

