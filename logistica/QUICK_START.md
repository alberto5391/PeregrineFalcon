# 🚀 QUICK START - Listados de Logística

## 🎯 En 2 Minutos

### 1️⃣ Verifica que todo esté corriendo
```bash
cd C:\aplicaciones moviles\docker
docker compose ps
```
Debe mostrar: `logistica-ionic`, `logistica-api`, `logistica-db` - **Running** ✅

### 2️⃣ Abre Ionic en tu navegador
```
http://localhost:8100
```

### 3️⃣ Accede a cualquier listado
```
http://localhost:8100/#/clientes-list
```

---

## 📋 Listados Disponibles (8 Total)

| # | Nombre | URL | Datos |
|---|--------|-----|-------|
| 1 | 👥 Clientes | `/#/clientes-list` | Nombre, Email, RFC, CURP |
| 2 | 🚗 Choferes | `/#/choferes-list` | Nombre, Licencia, Vigencia |
| 3 | 📍 Direcciones | `/#/direccioncliente-list` | Calle, Colonia, CP, Referencias |
| 4 | 🗺️ Estados | `/#/estados-list` | Nombre, Clave, Activo |
| 5 | 🏘️ Municipios | `/#/municipios-list` | Nombre, Clave, Estado |
| 6 | ☎️ Teléfonos | `/#/telefonocliente-list` | Número, Tipo, Cliente |
| 7 | 🚙 Vehículos | `/#/flotas-list` | Marca, Placa, VIN, Capacidad |
| 8 | 📦 Envíos | `/#/envios-list` | Guía, Estado, Costo, Fecha |

---

## 🛠️ Stack Técnico

```
Frontend:    Angular 17 + Ionic 7
Lenguaje:    TypeScript
HTTP:        Axios
Backend:     Directus
DB:          MariaDB 11.8
Estado:      ✅ LISTO
```

---

## 🔍 Verificar Datos

### Opción 1: Desde Directus
1. Abre: `http://localhost:8000`
2. Login: `admin@applogistica.com` / `admin123`
3. Ve a cualquier colección (Clientes, Choferes, etc)
4. Debe haber datos ✅

### Opción 2: Desde API
1. Abre: `http://localhost:8000/items/clientes`
2. Debe devolver JSON con datos

### Opción 3: Desde Ionic
1. Navega a `http://localhost:8100/#/clientes-list`
2. Debe mostrar una lista ✅

---

## ⚙️ Configuración

### Environment (Dev)
Archivo: `src/environments/environment.ts`
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8000'
};
```

### Environment (Prod)
Archivo: `src/environments/environment.prod.ts`
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://api.midominio.com'  // ← Cambiar al ir a producción
};
```

---

## 📂 Estructura de Carpetas

```
logistica/src/app/
├─ clientes-list/              ✅ Componente + Interfaz + Template
├─ choferes-list/              ✅ Componente + Interfaz + Template
├─ direccioncliente-list/      ✅ Componente + Interfaz + Template
├─ estados-list/               ✅ Componente + Interfaz + Template
├─ municipios-list/            ✅ Componente + Interfaz + Template
├─ telefonocliente-list/       ✅ Componente + Interfaz + Template
├─ flotas-list/                ✅ Componente + Interfaz + Template
├─ envios-list/                ✅ Componente + Interfaz + Template (existía)
├─ app-routing.module.ts       ✅ Rutas actualizadas
└─ environments/               ✅ Configuración actualizada
```

---

## 🔗 URLs Importantes

| Servicio | URL | Acceso |
|----------|-----|--------|
| **Ionic** | `http://localhost:8100` | Ninguno |
| **Directus** | `http://localhost:8000` | admin@applogistica.com / admin123 |
| **CloudBeaver** | `http://localhost:8978` | - |
| **Swagger API** | `http://localhost:8081` | - |

---

## ✨ Características

✅ Lista todos los datos de cada tabla
✅ Renderizado dinámico con *ngFor
✅ Type safety con TypeScript
✅ Error handling automático
✅ Lazy loading de módulos
✅ Botón flotante para crear (+)
✅ Formato de fechas automático
✅ Responsive (mobile + desktop)

---

## 🐛 Troubleshooting

### "No se muestran datos"
1. ¿Ionic está en http://localhost:8100? → Sí ✅
2. ¿Directus está en http://localhost:8000? → Sí ✅
3. ¿Hay datos en la tabla? → Verifica en Directus
4. ¿Console tiene errores? → Abre F12 → Console

### "CORS Error"
1. Reinicia Directus:
   ```bash
   docker compose restart api
   ```
2. Espera 10 segundos
3. Recarga la página

### "Cannot GET /clientes-list"
Es normal en SPAs. Usa la URL correcta:
- ❌ `http://localhost:8100/clientes-list`
- ✅ `http://localhost:8100/#/clientes-list`

---

## 🧪 Test Rápido

1. Abre: `http://localhost:8100`
2. En la consola del navegador (`F12`), escribe:
   ```javascript
   // Si ves "Ionic", está funcionando
   console.log('Ionic working');
   ```
3. Navega a: `http://localhost:8100/#/clientes-list`
4. Debe mostrar una lista de clientes ✅

---

## 🚀 Próximos Pasos

| Fase | Componentes | Estado |
|------|------------|--------|
| **1** | Lista (tabla-list) | ✅ HECHO |
| **2** | Vista (tabla-view) | ⏳ PRÓXIMO |
| **3** | Crear (tabla-form) | ⏳ PRÓXIMO |
| **4** | Editar (tabla-edit) | ⏳ PRÓXIMO |
| **5** | Búsqueda/Filtros | ⏳ PRÓXIMO |
| **6** | Paginación | ⏳ PRÓXIMO |

---

## 📚 Documentación

- 📄 `LISTADOS_CREADOS.md` - Detalles técnicos
- 📄 `INSTRUCCIONES_PRUEBA.md` - Pasos de verificación
- 📄 `ESTRUCTURA_LISTADOS.txt` - Diagrama visual
- 📄 `RESUMEN_IMPLEMENTACION.md` - Resumen ejecutivo

---

## 🎓 Referencia de Código

Patrón utilizado en todos los listados:

**TypeScript:**
```typescript
async cargarXXX(): Promise<void> {
  try {
    const response = await axios.get(`${environment.apiUrl}/items/xxx`);
    this.xxx = response.data.data;
  } catch (error) {
    console.error('Error:', error);
  }
}
```

**HTML:**
```html
<ion-item *ngFor="let item of items">
  <ion-label>{{ item.nombre }}</ion-label>
</ion-item>
```

---

## ✅ Checklist Final

- [ ] Ionic corre en `http://localhost:8100`
- [ ] Directus corre en `http://localhost:8000`
- [ ] DB MariaDB está disponible
- [ ] Clientes-list carga datos
- [ ] Choferes-list carga datos
- [ ] Otros listados cargan datos
- [ ] Botones "+" funcionan
- [ ] No hay errores en console (F12)

---

## 📞 Soporte

Si algo no funciona:
1. Verifica checklist ✅
2. Lee `INSTRUCCIONES_PRUEBA.md`
3. Revisa console de navegador (F12)
4. Reinicia Docker: `docker compose restart`

---

**Estado:** 🟢 **LISTO PARA USAR**
**Creado:** 2026-12-08
**Usuario:** @alberto5391
**Versión Angular:** 17
