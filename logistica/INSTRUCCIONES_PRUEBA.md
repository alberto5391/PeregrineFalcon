# 🧪 Instrucciones para Probar los Listados

## ✅ Verificación Rápida

1. **Abre Ionic en tu navegador:**
   ```
   http://localhost:8100
   ```

2. **Navega a cualquier listado** (haz clic en la barra de direcciones y agrega la ruta):
   
   **Listados disponibles:**
   - `/#/clientes-list` → Lista de Clientes
   - `/#/choferes-list` → Lista de Choferes
   - `/#/direccioncliente-list` → Direcciones de Clientes
   - `/#/estados-list` → Estados
   - `/#/municipios-list` → Municipios
   - `/#/telefonocliente-list` → Teléfonos de Clientes
   - `/#/flotas-list` → Vehículos
   - `/#/envios-list` → Envíos

---

## 🔍 Pasos de Verificación

### Paso 1: Verificar que Directus tiene datos
1. Abre: `http://localhost:8000`
2. Login con:
   - **Email:** `admin@applogistica.com`
   - **Contraseña:** `admin123`
3. Navega a cada colección y verifica que hay datos:
   - Clientes
   - Choferes
   - Direccioncliente
   - Estados
   - Municipios
   - Telefonocliente
   - Flotas

### Paso 2: Probar cada Listado en Ionic

**Clientes:**
- URL: `http://localhost:8100/#/clientes-list`
- Debe mostrar: Nombre completo, email, RFC, CURP
- Botón "+" en esquina inferior derecha para crear

**Choferes:**
- URL: `http://localhost:8100/#/choferes-list`
- Debe mostrar: Nombre, licencia, vigencia, estado activo
- Botón "+" para crear

**Direcciones:**
- URL: `http://localhost:8100/#/direccioncliente-list`
- Debe mostrar: Tipo, calle, colonia, CP, referencias
- Botón "+" para crear

**Estados:**
- URL: `http://localhost:8100/#/estados-list`
- Debe mostrar: Nombre, clave, estado activo
- Botón "+" para crear

**Municipios:**
- URL: `http://localhost:8100/#/municipios-list`
- Debe mostrar: Nombre, clave, estado, activo
- Botón "+" para crear

**Teléfonos:**
- URL: `http://localhost:8100/#/telefonocliente-list`
- Debe mostrar: Número, tipo, ID cliente
- Botón "+" para crear

**Vehículos/Flotas:**
- URL: `http://localhost:8100/#/flotas-list`
- Debe mostrar: Marca, modelo, placa, VIN, tipo, KM, capacidad, estado
- Botón "+" para crear

**Envíos:**
- URL: `http://localhost:8100/#/envios-list`
- Ya existía - debe mostrar: Guía, categoría, estado, costo, fecha
- Botón "+" para crear

---

## 🐛 Si algo no funciona

### **Error: "No se muestran datos"**
1. Verifica que Directus esté en `http://localhost:8000`
2. Verifica que haya datos en la tabla (accede a Directus)
3. Abre la consola del navegador (`F12` → `Console`)
4. Verifica si hay errores HTTP (la URL debe ser accesible)

### **Error: "CORS error"**
1. Verifica que `docker-compose.yml` tenga las variables CORS configuradas
2. Reinicia Directus:
   ```powershell
   cd C:\aplicaciones moviles\docker
   docker compose restart api
   ```

### **Error: "Cannot GET ..."**
Esto es normal en SPAs. Usa el formato `/#/ruta` en lugar de `/ruta`

---

## 📊 Estructura de Datos Esperada

### Clientes
```
Nombre completo
Email
RFC
CURP
Fecha de registro
```

### Choferes
```
Nombre y apellidos
Número de licencia
Fecha de vigencia
Estado (Activo/Inactivo)
```

### Direcciones
```
Tipo de domicilio
Calle y número
Colonia
Código postal
Referencias
```

### Estados
```
Nombre del estado
Clave (ej: MEX, CDMX)
Activo (Sí/No)
```

### Municipios
```
Nombre del municipio
Clave
ID del estado
Activo (Sí/No)
```

### Teléfonos
```
Número de teléfono
Tipo (celular, casa, trabajo, etc)
Cliente asociado
```

### Vehículos
```
Marca y modelo
Placa
VIN (número de serie)
Tipo de vehículo
Kilómetros actuales
Capacidad (kg)
Estado
```

### Envíos
```
Número de guía
Categoría del paquete
Estado actual
Costo
Fecha de envío
```

---

## 🔗 URLs de Acceso Rápido

| Servicio | URL | Credenciales |
|----------|-----|--------------|
| **Ionic App** | `http://localhost:8100` | - |
| **Directus CMS** | `http://localhost:8000` | admin@applogistica.com / admin123 |
| **CloudBeaver DB** | `http://localhost:8978` | - |
| **Swagger API** | `http://localhost:8081` | - |

---

## 📝 Notas Importantes

1. **Axios:** Se usa para hacer peticiones HTTP a Directus
2. **Interfaz TypeScript:** Cada tabla tiene su interfaz para type-safety
3. **Rutas Lazy Loading:** Cada componente se carga bajo demanda
4. **Standalone:** Configurados como `standalone: false` usando NgModules
5. **Ambiente:** Usa `environment.ts` para desarrollo y `environment.prod.ts` para producción

---

## ✨ Próximos Pasos Recomendados

1. **Crear formularios (tabla-form)** - Para agregar nuevos registros
2. **Crear vistas detalladas (tabla-view)** - Para ver un registro específico
3. **Crear edición (tabla-edit)** - Para modificar registros
4. **Agregar búsqueda** - Filtrar por campo
5. **Agregar paginación** - Mostrar 10-20 registros por página
6. **Agregar ordenamiento** - Ordenar por columnas

---

## 🎯 Checklist de Verificación

- [ ] Ionic está en `http://localhost:8100`
- [ ] Directus está en `http://localhost:8000`
- [ ] DB MariaDB está disponible
- [ ] Clientes-list carga datos
- [ ] Choferes-list carga datos
- [ ] Direcciones-list carga datos
- [ ] Estados-list carga datos
- [ ] Municipios-list carga datos
- [ ] Teléfonos-list carga datos
- [ ] Flotas-list carga datos
- [ ] Envíos-list funciona (ya existía)
- [ ] Los botones "+" funcionan

**Estado:** Listo para usar 🚀
