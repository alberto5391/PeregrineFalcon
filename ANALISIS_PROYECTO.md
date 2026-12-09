# Análisis del Proyecto Logistica

## 📋 Resumen Ejecutivo

**Logistica** es una aplicación **móvil multiplataforma** (iOS/Android) construida con **Ionic 8 + Angular 20** que funciona como un sistema de gestión de envíos y paquetes. La aplicación se comunica con un **backend API RESTful** (Directus) y una **base de datos MariaDB**, todo orquestado con **Docker Compose**.

---

## 🏗️ Arquitectura del Proyecto

### Stack Tecnológico

```
┌─────────────────────────────────────────────────────────────┐
│                   FRONTEND (Móvil/Web)                       │
│                   Ionic 8 + Angular 20                       │
│                   TypeScript + SCSS                          │
└──────────────────────┬──────────────────────────────────────┘
                       │ HTTP/AXIOS
┌──────────────────────▼──────────────────────────────────────┐
│                   API (Backend)                              │
│                   Directus 11+ (Node.js)                     │
│         CORS habilitado, Autenticación Admin                 │
└──────────────────────┬──────────────────────────────────────┘
                       │ MySQL/TCP
┌──────────────────────▼──────────────────────────────────────┐
│                   Database                                   │
│                   MariaDB 11.8                               │
│         Contenedor: logistica-db (Puerto 3310)               │
└─────────────────────────────────────────────────────────────┘
```

---

## 🐳 Docker Compose - Servicios

### 1. **db** - Base de Datos MariaDB
- **Imagen**: `mariadb:11.8`
- **Puerto**: `3310:3306`
- **Base de datos**: `logistica`
- **Usuario**: `logistica / logistica123`
- **Root**: `root123`
- **Volumen**: Datos persistidos + scripts iniciales en `/database/init/`
- **Health Check**: Validación cada 5 segundos

### 2. **api** - API Directus
- **Imagen**: `directus/directus:latest`
- **Puerto**: `8000:8055`
- **Funcionalidad**: CMS sin cabecera con API RESTful automática
- **Credenciales Admin**:
  - Email: `admin@applogistica.com`
  - Contraseña: `admin123`
- **CORS**: Totalmente habilitado (desarrollo)
- **Base de datos**: Conectada a MariaDB

### 3. **cloudbeaver** - Gestor de Base de Datos
- **Imagen**: `dbeaver/cloudbeaver:latest`
- **Puerto**: `8978:8978`
- **Funcionalidad**: UI web para administrar la BD
- **Acceso**: Solo después de que `db` esté healthy

### 4. **swagger** - Documentación API
- **Imagen**: `swaggerapi/swagger-ui:latest`
- **Puerto**: `8081:8080`
- **Funcionalidad**: Visualiza especificaciones OpenAPI de Directus

### 5. **app_logistica** - Aplicación Ionic
- **Build**: Local desde `./logistica/Dockerfile`
- **Puerto**: `8100:8100`
- **Funcionalidad**: Dev server Ionic con hot reload
- **Volúmenes**: 
  - Código fuente del proyecto
  - `node_modules` persistidos
- **Polling**: Habilitado para detectar cambios de archivos

---

## 📱 Frontend - Aplicación Ionic

### Stack
- **Framework**: Ionic 8 + Angular 20 (módulos, no standalone)
- **Lenguaje**: TypeScript
- **Estilos**: SCSS
- **Testing**: Karma + Jasmine
- **Capacitor**: 8.5.0 (soporte Android/iOS)

### Dependencias Principales
```json
{
  "@ionic/angular": "8.8.17",
  "@angular/*": "20.3.30",
  "axios": "1.21.1",
  "rxjs": "7.8.0",
  "@capacitor/*": "8.5.0"
}
```

### Estructura de Carpetas

```
logistica/src/app/
├── services/
│   └── api.service.ts        // Cliente HTTP a Directus
├── envios-list/              // Listado de envíos
│   ├── envios-list.page.ts
│   ├── envios-list.page.html
│   ├── envios-list.module.ts
│   └── envios-list.page.scss
├── envio-detalle/            // Detalles de un envío
│   ├── envio-detalle.page.ts
│   ├── envio-detalle.page.html
│   └── envio-detalle.module.ts
├── envio-form/               // Crear nuevo envío
│   ├── envio-form.page.ts
│   ├── envio-form.page.html
│   └── envio-form.module.ts
├── envio-edit/               // Editar envío existente
│   ├── envio-edit.page.ts
│   ├── envio-edit.page.html
│   └── envio-edit.module.ts
├── tabs/                     // Navegación por pestañas
│   ├── tabs-routing.module.ts
│   └── tabs.module.ts
├── tab1/, tab2/, tab3/       // Páginas de pestañas
└── explore-container/        // Componente compartido
```

### Rutas Principales
```typescript
{
  path: '',                    // → Tabs (inicio)
  path: 'envios-list',         // → Listado de envíos
  path: 'envio-detalle/:id',   // → Detalles de envío
  path: 'envio-form',          // → Crear nuevo envío
  path: 'envio-edit/:id'       // → Editar envío
}
```

### Comunicación con API
- **Cliente**: `axios` (en lugar de RxJS Observable)
- **Endpoint base**: `http://localhost:8000/items`
- **Autenticación**: Configurada en Directus (admin)

**Ejemplo - API Service**:
```typescript
async cargarEnvios(): Promise<void> {
  const response = await axios.get(
    `${environment.apiUrl}/items/envios`
  );
  this.envios = response.data.data;
}
```

---

## 🗄️ Base de Datos

### Tablas Principales

#### 1. **Geografía**
- `estados` - Estados de envío (id, nombre, clave, activo)
- `municipios` - Municipios (id, nombre, estado, activo)

#### 2. **Clientes**
- `clientes` - Datos de clientes (nombre, email, RFC, CURP)
- `telefonocliente` - Teléfonos de clientes (relación 1:N)

#### 3. **Envíos** (Inferida por código)
- `envios` - Registros de envíos con:
  - `idenvio` (PK)
  - `numeroguia` (tracking)
  - `categoria_paquete`
  - `estado_actual`
  - `costoenvio`
  - `fechadeenvio`

---

## 🔄 Flujo de Funcionamiento

### 1. **Inicio de Servicios**
```bash
docker-compose up
```

**Secuencia**:
1. MariaDB inicia con scripts de inicialización
2. Directus conecta a MariaDB
3. CloudBeaver espera salud de DB
4. Swagger se conecta a Directus
5. Ionic inicia dev server en puerto 8100

### 2. **Interacción del Usuario**
1. Usuario abre app Ionic en `http://localhost:8100`
2. Navega a "Envios List" → `GET /items/envios` via Directus
3. Ve listado de envíos
4. Click en envío → Detalles con parámetro `:id`
5. Puede editar o crear nuevos envíos

### 3. **Comunicación de Datos**
```
Ionic App
  ↓ axios.get('http://localhost:8000/items/envios')
Directus API (Node.js)
  ↓ SQL queries
MariaDB (Puerto 3306 interno, 3310 externo)
```

---

## 🔐 Configuración de Seguridad

### Producción (RIESGOS ACTUALES)
⚠️ **Credenciales hardcodeadas en docker-compose.yml**:
- Root DB: `root123`
- Directus Admin: `admin123`
- Ambas versiones de desarrollo, NO para producción

⚠️ **CORS habilitado completamente**:
```yaml
CORS_ENABLED: "true"
CORS_ORIGIN: "true"  # Acepta cualquier origen
```

✅ **Recomendaciones**:
1. Usar `.env` para credenciales
2. Restringir CORS a dominios específicos
3. Implementar autenticación JWT en Directus
4. HTTPS en producción
5. Cambiar credenciales por defecto

---

## 🛠️ Comandos Útiles

### Desarrollo
```bash
# Iniciar todo
docker-compose up

# Iniciar en background
docker-compose up -d

# Ver logs
docker-compose logs -f

# Detener servicios
docker-compose down

# Acceder a MariaDB
docker exec -it logistica-db mysql -u root -proot123 logistica
```

### URLs de Acceso
- **App Ionic**: http://localhost:8100
- **API Directus**: http://localhost:8000
- **CloudBeaver (DB)**: http://localhost:8978
- **Swagger (Docs)**: http://localhost:8081

---

## 📊 Estado del Proyecto

### ✅ Implementado
- [x] Estructura base Ionic 8 + Angular 20
- [x] Docker Compose con 5 servicios
- [x] MariaDB con tablas iniciales
- [x] Directus como API
- [x] Páginas CRUD para envíos
- [x] Enrutamiento lazy-load

### 🚧 Por Implementar / Mejorar
- [ ] Autenticación de usuarios (login/logout)
- [ ] Validaciones de formularios robustas
- [ ] Paginación en listados
- [ ] Filtros de búsqueda
- [ ] Error handling mejorado
- [ ] Interceptores HTTP para tokens
- [ ] Testing unitario
- [ ] Documentación de API (Swagger setup)
- [ ] Configuración de Capacitor Android/iOS
- [ ] Manejo de offlineMode con SQLite
- [ ] Notificaciones push

### ⚠️ Problemas Detectados
- [ ] ApiService usa endpoint base incompleto
- [ ] No hay validación de errores HTTP
- [ ] Falta configuración de ambiente (environment.ts)
- [ ] No hay interceptor de autenticación
- [ ] Formularios posiblemente sin validación

---

## 📦 Dependencias Críticas

| Dependencia | Versión | Uso |
|-------------|---------|-----|
| Angular | 20.3.30 | Framework principal |
| Ionic | 8.8.17 | UI móvil |
| Capacitor | 8.5.0 | Acceso a APIs nativas |
| TypeScript | 5.9.3 | Tipado estático |
| RxJS | 7.8.0 | Programación reactiva |
| Axios | 1.21.1 | HTTP client |

---

## 🎯 Próximos Pasos Recomendados

1. **Configurar ambiente**: Crear `.env` con variables de desarrollo
2. **Mejorar API Service**: Implementar interceptores y manejo de errores
3. **Autenticación**: Agregar login con JWT de Directus
4. **Validaciones**: FormGroup + Validators en formularios
5. **Testing**: Configurar pruebas unitarias
6. **Documentación**: Generar OpenAPI specs en Directus
7. **Build**: Crear build APK/IPA con Capacitor

---

**Generado**: 2026-12-08  
**Versión del Proyecto**: 0.0.0 (en desarrollo)
