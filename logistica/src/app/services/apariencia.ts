// Colores e iconos para mostrar valores de texto en las tarjetas de las listas.
// Los colores son de Ionic: success, tertiary, warning, danger, medium, primary.

function normal(valor: unknown): string {
  return String(valor ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}

export function colorIncidencia(estado: string): string {
  const e = normal(estado);
  if (e.includes('resuelt') || e.includes('cerrad')) return 'success';
  if (e.includes('abiert')) return 'danger';
  return 'warning'; // en proceso, investigan...
}

export function incidenciaAbierta(estado: string): boolean {
  return colorIncidencia(estado) !== 'success';
}

export function colorGravedad(nivel: string): string {
  const n = normal(nivel);
  if (n.includes('critic') || n.includes('grave') || n.includes('alta')) return 'danger';
  if (n.includes('media') || n.includes('moderad')) return 'warning';
  return 'success'; // leve, baja
}

export function iconoIncidencia(tipo: string): string {
  const t = normal(tipo);
  if (t.includes('accidente')) return 'car-outline';
  if (t.includes('averia')) return 'construct-outline';
  if (t.includes('clima')) return 'rainy-outline';
  if (t.includes('dano')) return 'cube-outline';
  if (t.includes('direccion')) return 'location-outline';
  if (t.includes('extravi')) return 'search-outline';
  if (t.includes('robo')) return 'lock-open-outline';
  if (t.includes('ausente')) return 'person-remove-outline';
  if (t.includes('rechazo')) return 'hand-left-outline';
  if (t.includes('retraso')) return 'time-outline';
  return 'warning-outline';
}

export function colorPago(estado: string): string {
  const e = normal(estado);
  if (e.includes('aprobad')) return 'success';
  if (e.includes('rechazad') || e.includes('cancelad')) return 'danger';
  if (e.includes('reembolsad')) return 'medium';
  return 'warning'; // pendiente, en proceso
}

export function iconoMetodoPago(metodo: string): string {
  const m = normal(metodo);
  if (m.includes('efectivo')) return 'cash-outline';
  if (m.includes('transfer') || m.includes('spei')) return 'swap-horizontal-outline';
  if (m.includes('deposito')) return 'business-outline';
  if (m.includes('tienda')) return 'storefront-outline';
  return 'card-outline'; // tarjetas
}

export function iconoServicio(tipo: string): string {
  const t = normal(tipo);
  if (t.includes('llanta')) return 'ellipse-outline';
  if (t.includes('electric')) return 'flash-outline';
  if (t.includes('freno')) return 'hand-left-outline';
  if (t.includes('motor') || t.includes('afinacion')) return 'cog-outline';
  if (t.includes('preventivo')) return 'shield-checkmark-outline';
  if (t.includes('transmision')) return 'cog-outline';
  if (t.includes('aceite')) return 'water-outline';
  if (t.includes('hojalateria')) return 'color-palette-outline';
  if (t.includes('verificacion')) return 'clipboard-outline';
  return 'construct-outline';
}

export function colorInventario(estado: string): string {
  const e = normal(estado);
  if (e.includes('entregado')) return 'success';
  if (e.includes('retenido')) return 'danger';
  if (e.includes('devuelto')) return 'warning';
  if (e.includes('reparto') || e.includes('transito')) return 'tertiary';
  return 'medium'; // recibido, en almacén, clasificado, empacado
}

// Días completos entre dos fechas (hasta hoy si falta la segunda).
export function dias(desde: string | null, hasta?: string | null): number {
  if (!desde) return 0;
  const fin = hasta ? new Date(hasta) : new Date();
  return Math.max(0, Math.floor((fin.getTime() - new Date(desde).getTime()) / 86400000));
}

export { colorEstadoEnvio } from './estados-envio';

// ---- Clientes, teléfonos y direcciones ----
export function iniciales(...partes: (string | null | undefined)[]): string {
  return partes.filter(Boolean).slice(0, 2).map(p => String(p).trim()[0]?.toUpperCase() ?? '').join('') || '?';
}

// 4491234567 -> 449 123 4567 (si no son 10 dígitos se deja igual).
export function formatoTelefono(numero: string): string {
  const d = String(numero ?? '').replace(/\D/g, '');
  return d.length === 10 ? `${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6)}` : String(numero ?? '');
}

export function iconoTelefono(tipo: string): string {
  const t = normal(tipo);
  if (t.includes('whatsapp')) return 'logo-whatsapp';
  if (t.includes('movil') || t.includes('celular') || t.includes('personal')) return 'phone-portrait-outline';
  if (t.includes('casa')) return 'home-outline';
  if (t.includes('oficina') || t.includes('trabajo')) return 'business-outline';
  if (t.includes('emergencia')) return 'medkit-outline';
  return 'call-outline';
}

export function iconoDomicilio(tipo: string): string {
  const t = normal(tipo);
  if (t.includes('bodega')) return 'cube-outline';
  if (t.includes('fiscal')) return 'document-text-outline';
  if (t.includes('oficina') || t.includes('trabajo')) return 'business-outline';
  if (t.includes('descanso')) return 'sunny-outline';
  if (t.includes('local')) return 'storefront-outline';
  if (t.includes('departamento')) return 'business-outline';
  return 'home-outline';
}

// ---- Choferes y sucursales ----
// Licencia: vencida, por vencer (60 días o menos) o vigente.
export function estadoLicencia(vigencia: string | null): { texto: string; color: string } {
  if (!vigencia) return { texto: 'Sin vigencia', color: 'medium' };
  const restantes = Math.floor((new Date(vigencia + 'T23:59:59').getTime() - Date.now()) / 86400000);
  if (restantes < 0) return { texto: 'Licencia vencida', color: 'danger' };
  if (restantes <= 60) return { texto: `Vence en ${restantes} día(s)`, color: 'warning' };
  return { texto: 'Licencia vigente', color: 'success' };
}

export function iconoSucursal(tipo: string): string {
  const t = normal(tipo);
  if (t.includes('corporativo') || t.includes('matriz')) return 'business-outline';
  if (t.includes('cedis') || t.includes('distribucion') || t.includes('almacen')) return 'cube-outline';
  if (t.includes('hub') || t.includes('clasificacion')) return 'git-network-outline';
  if (t.includes('devolucion')) return 'return-down-back-outline';
  if (t.includes('mostrador') || t.includes('entrega')) return 'storefront-outline';
  return 'home-outline';
}
