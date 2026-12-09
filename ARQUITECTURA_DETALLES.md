# Detalles Arquitectura - Proyecto Logistica

## 🔌 Mapa de Puertos y Servicios

```
┌──────────────────────────────────────────────────────┐
│                    Tu Máquina Host                    │
├──────────────────────────────────────────────────────┤
│                                                       │
│  :8100 ◄─────── Ionic Dev Server ───────────────────┼─────┐
│  :8000 ◄─────── Directus API (Node.js) ─────────────┼─────┐
│  :8081 ◄─────── Swagger UI ──────────────────────────┼─────┐
│  :8978 ◄─────── CloudBeaver (GUI DB) ───────────────┼─────┐
│  :3310 ◄─────── MariaDB Puerto Externo ─────────────┼─────┐
│                                                       │     │
└───────────────────────────────────────────────────────┘     │
                                                              │
                   ┌────────────────────────────────────────┘
                   │
              ┌────▼─────────────────────────────────────┐
              │      Docker Network: red_logistica      │
              │       (Bridge Network)                   │
              └────┬─────────────────────────────────────┘
                   │
        ┌──────────┼──────────┬────────────┬────────────┐
        │          │          │            │            │
    ┌───▼──┐  ┌───▼──┐  ┌───▼───┐   ┌───▼───┐    ┌───▼──┐
    │  db  │  │ api  │  │swagger │   │ cloud │    │ app  │
    │      │  │      │  │        │   │beaver │    │      │
    │Maria │  │Direct│  │Swagger │   │Dbeaver│    │Ionic │
    │DB    │  │us    │  │UI      │   │       │    │Dev   │
    │      │  │      │  │        │   │       │    │      │
    └──┬───┘  └───┬──┘  └────┬───┘   └───┬───┘    └───┬──┘
       │          │          │          │            │
       │          └──────────┼──────────┴────────────┘
       │                     │ (HTTP queries)
       │                     │
       └─────────────────────┘ (puerto 3306 interno)
```

---

## 🔄 Flujo de Datos

### Scenario 1: Listar Envíos
```
┌─────────────────────────────────────────────────────────┐
│ 1. Usuario abre app en http://localhost:8100            │
│    → Ionic carga envios-list.page.ts                    │
└──────────────────┬──────────────────────────────────────┘
                   │
┌──────────────────▼──────────────────────────────────────┐
│ 2. ngOnInit() llama a cargarEnvios()                    │
│    → axios.get('http://localhost:8000/items/envios')   │
└──────────────────┬──────────────────────────────────────┘
                   │
┌──────────────────▼──────────────────────────────────────┐
│ 3. HTTP Request llega a Directus API                   │
│    → Directus interpreta: GET /items/envios            │
│    → Valida autenticación (admin context)              │
└──────────────────┬──────────────────────────────────────┘
                   │
┌──────────────────▼──────────────────────────────────────┐
│ 4. Directus ejecuta SQL en MariaDB                     │
│    → SELECT * FROM envios;                             │
│    → Puerto interno 3306                               │
└──────────────────┬──────────────────────────────────────┘
                   │
┌──────────────────▼──────────────────────────────────────┐
│ 5. MariaDB retorna datos                               │
│    ← JSON response: { data: [...] }                     │
└──────────────────┬──────────────────────────────────────┘
                   │
┌──────────────────▼──────────────────────────────────────┐
│ 6. Ionic renderiza template                            │
│    ← *ngFor="let envio of envios" loop                  │
│    ← this.envios se actualiza con response.data.data   │
└──────────────────┬──────────────────────────────────────┘
                   │
                   ▼
         ┌────────────────────┐
         │ ✅ Envíos listados │
         └────────────────────┘
```

### Scenario 2: Crear Nuevo Envío
```
Usuario → Formulario Ionic
  ↓
  Form submit
  ↓
POST /items/envios { numeroguia, categoria, estado, costo, fecha }
  ↓
Directus API
  ↓
INSERT INTO envios ...
  ↓
MariaDB
  ↓
JSON response { id, ... }
  ↓
✅ Redirecciona a envios-list
```

---

## 🗂️ Estructura de Código Angular

### Módulos Lazy-Loaded

```
app-routing.module.ts
├── '' → TabsPageModule
│         ├── tab1.module.ts
│         ├── tab2.module.ts
│         └── tab3.module.ts
├── 'envios-list' → EnviosListPageModule
├── 'envio-detalle/:id' → EnvioDetallePageModule
├── 'envio-form' → EnvioFormPageModule
└── 'envio-edit/:id' → EnvioEditPageModule
```

### Componentes Principales

```
AppComponent (Root)
│
└── TabsPageComponent (Navigation)
    ├── Tab1Page
    ├── Tab2Page
    └── Tab3Page
        
Rutas Independientes:
├── EnviosListPage
│   ├── Llama: ApiService.getEnvios()
│   ├── Renderiza: Listado de envios
│   └── Acciones: Ver detalle, Crear nuevo, Editar
│
├── EnvioDetallePage
│   ├── Parámetro: :id (ActivatedRoute)
│   ├── Llama: ApiService.getEnvio(id)
│   └── Renderiza: Detalles completos
│
├── EnvioFormPage
│   ├── Renderiza: Formulario vacío
│   └── Acción POST: Crear nuevo envío
│
└── EnvioEditPage
    ├── Parámetro: :id
    ├── Renderiza: Formulario prellenado
    └── Acción PATCH/PUT: Actualizar envío
```

---

## 📡 Configuración de Directus

### Variables de Entorno (docker-compose.yml)

```yaml
# Autenticación
SECRET: logistica-directus-clave-2026       # Clave para firmar tokens
ADMIN_EMAIL: admin@applogistica.com
ADMIN_PASSWORD: admin123

# Base de Datos
DB_CLIENT: mysql
DB_HOST: db                 # Nombre del servicio Docker
DB_PORT: 3306
DB_DATABASE: logistica
DB_USER: root
DB_PASSWORD: root123

# API
PUBLIC_URL: http://localhost:8000
NODE_ENV: development

# CORS (⚠️ Demasiado permisivo)
CORS_ENABLED: true
CORS_ORIGIN: true          # Acepta ANY origin
CORS_METHODS: GET,POST,PATCH,DELETE,OPTIONS
CORS_CREDENTIALS: true
```

### Endpoints Generados Automáticamente

Directus genera automáticamente:
```
GET    /items/envios              → Listar todos
GET    /items/envios/:id          → Obtener uno
POST   /items/envios              → Crear
PATCH  /items/envios/:id          → Actualizar
DELETE /items/envios/:id          → Eliminar
GET    /items/clientes            → Listar clientes
GET    /items/estados             → Listar estados
GET    /items/municipios          → Listar municipios
...
```

---

## 🐳 Docker - Volúmenes y Persistencia

### Volúmenes Nombrados

```yaml
volumes:
  mariadb_data:               # Datos persistentes BD
  logistica_node_modules:     # node_modules de app
  cloudbeaver_data:           # Datos CloudBeaver
  directus_uploads:           # Archivos subidos
  directus_extensions:        # Plugins Directus
```

### Volúmenes Bind (Montajes Locales)

```yaml
app_logistica:
  volumes:
    - ./logistica:/app              # Código fuente en vivo
    - logistica_node_modules:/app/node_modules

db:
  volumes:
    - ./database/init:/docker-entrypoint-initdb.d  # Scripts SQL
```

**Ventaja**: Los cambios de código se reflejan en tiempo real sin reconstruir.

---

## 🔐 Autenticación en Directus

### Estado Actual
- ✅ Usuario admin creado automáticamente
- ❌ No hay login en Ionic
- ❌ Las requests usan contexto admin por defecto

### Flujo de Autenticación Recomendado

```
1. Usuario entra credenciales en Ionic
   ↓
2. POST /auth/login { email, password }
   ↓
3. Directus retorna { access_token, refresh_token }
   ↓
4. Ionic almacena token en localStorage / Secure Storage
   ↓
5. Interceptor Angular agrega header:
   Authorization: Bearer <access_token>
   ↓
6. Directus valida token en cada request
```

---

## 🔧 Configuración Recomendada para Producción

### Dockerfile Mejorado
```dockerfile
# Cambiar de alpine a slim para seguridad
FROM node:22-slim

# Usar unprivileged user
USER node

# Health check en la app
HEALTHCHECK --interval=30s --timeout=10s CMD curl http://localhost:8100/health
```

### docker-compose.yml Mejorado
```yaml
# Usar .env file
env_file:
  - .env

# Limitar recursos
app_logistica:
  deploy:
    resources:
      limits:
        cpus: '1'
        memory: 512M

# Restart policy mejorada
restart: on-failure:3

# Logging centralizado
logging:
  driver: json-file
  options:
    max-size: "10m"
    max-file: "3"
```

### Archivo .env (crear)
```env
# Database
MARIADB_ROOT_PASSWORD=your_secure_password_here
MARIADB_DATABASE=logistica
MARIADB_USER=logistica
MARIADB_PASSWORD=your_app_password_here

# Directus
DIRECTUS_SECRET=your_very_long_secret_key_here
DIRECTUS_ADMIN_EMAIL=admin@applogistica.com
DIRECTUS_ADMIN_PASSWORD=your_secure_admin_password
DIRECTUS_PUBLIC_URL=https://api.yourdomain.com

# CORS
CORS_ORIGIN=https://app.yourdomain.com,https://www.yourdomain.com

# App
APP_ENV=production
API_URL=https://api.yourdomain.com
```

---

## 📝 Bases de Datos - Relaciones

### Diagrama ER (Entidad-Relación)

```
┌─────────────┐
│   ESTADOS   │
├─────────────┤
│ idestado(PK)│
│ nombre      │
│ clave       │
│ activo      │
└──────┬──────┘
       │ 1:N
       │
       │
┌──────▼────────────┐
│   MUNICIPIOS      │
├───────────────────┤
│ idmunicipio(PK)   │
│ nombre            │
│ clave             │
│ fkestado(FK) ◄────┤
│ activo            │
└───────────────────┘


┌──────────────────────┐
│    CLIENTES          │
├──────────────────────┤
│ idcliente(PK)        │
│ nombre               │
│ apellido_paterno     │
│ apellido_materno     │
│ email (UNIQUE)       │
│ rfc (UNIQUE)         │
│ curp (UNIQUE)        │
│ activo               │
│ fecha                │
└──────┬───────────────┘
       │ 1:N
       │
       │
┌──────▼──────────────────┐
│   TELEFONOCLIENTE       │
├─────────────────────────┤
│ idtelcli(PK)            │
│ telefono                │
│ tipo_telefono           │
│ fkidcli(FK) ◄───────────┤
└─────────────────────────┘


(Inferida por código)
┌──────────────────┐
│    ENVIOS        │
├──────────────────┤
│ idenvio(PK)      │
│ numeroguia       │
│ categoria_paquete│
│ estado_actual    │
│ costoenvio       │
│ fechadeenvio     │
└──────────────────┘
(Probablemente FK a clientes)
```

---

## 🚀 Performance y Optimización

### Problemas Potenciales

1. **Sin Paginación**
   - Cargar todos los envíos a la vez
   - Solución: `GET /items/envios?limit=20&offset=0`

2. **Sin Caché**
   - Cada clic recarga datos
   - Solución: Usar RxJS shareReplay() o Angular signals

3. **Sin Índices de BD**
   - Queries lentas en grandes tablas
   - Solución: ALTER TABLE envios ADD INDEX (numeroguia)

4. **Conexión Directa a API**
   - Sin autenticación real
   - Solución: Implementar JWT

---

## 📚 Referencias y Documentación

### Sitios Oficiales
- Ionic: https://ionicframework.com/docs
- Angular 20: https://angular.io/guide/setup
- Directus: https://docs.directus.io/
- MariaDB: https://mariadb.com/docs/
- Capacitor: https://capacitorjs.com/docs/

### Comandos Útiles de desarrollo

```bash
# Instalar dependencias
npm install

# Desarrollo local
ng serve

# Build producción
ng build

# Tests
ng test

# Linting
ng lint

# Debug Chrome DevTools
ionic serve --external

# Build Android
ionic capacitor run android

# Build iOS
ionic capacitor run ios
```

---

**Última actualización**: 2026-12-08
