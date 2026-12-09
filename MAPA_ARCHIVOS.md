# 📂 Mapa de Archivos - Proyecto Logistica

**Generado**: 2026-12-08  
**Total de Archivos**: 90+  
**Tamaño Total**: ~800 MB (con node_modules)

---

## 🗂️ Estructura de Directorios

```
C:\aplicaciones moviles\docker\
│
├── 📋 DOCUMENTACIÓN NUEVA ✨
│   ├── INDEX.md ⭐ (Comienza aquí)
│   ├── RESUMEN_EJECUTIVO.md
│   ├── ANALISIS_PROYECTO.md
│   ├── ARQUITECTURA_DETALLES.md
│   ├── HALLAZGOS_Y_RECOMENDACIONES.md
│   ├── GUIA_INICIO_RAPIDO.md
│   └── DIAGRAMA_ARQUITECTURA.png (Generado)
│
├── 📦 docker-compose.yml (2.8 KB)
│   └─ Configuración de 5 servicios Docker
│
├── 📂 logistica/ (Aplicación Ionic + Angular)
│   ├── 📄 package.json (2.04 KB)
│   │   └─ Dependencias: Angular 20, Ionic 8, Capacitor 8
│   │
│   ├── 📄 angular.json (4.26 KB)
│   │   └─ Configuración de build Angular
│   │
│   ├── 📄 ionic.config.json (0.09 KB)
│   │   └─ Configuración de Ionic
│   │
│   ├── 📄 capacitor.config.ts (0.18 KB)
│   │   └─ Configuración de Capacitor (Android/iOS)
│   │
│   ├── 📄 dockerfile (4.12 KB)
│   │   └─ Script de inicialización Ionic en Docker
│   │
│   ├── 📄 karma.conf.js (1.39 KB)
│   │   └─ Configuración de testing (Jasmine)
│   │
│   ├── 📄 tsconfig.json (0.91 KB)
│   │   └─ Configuración de TypeScript
│   │
│   ├── 📄 .eslintrc.json (1.09 KB)
│   │   └─ Reglas de linting (ESLint)
│   │
│   ├── 📄 .browserslistrc (0.53 KB)
│   │   └─ Navegadores soportados
│   │
│   ├── 📄 .editorconfig (0.27 KB)
│   │   └─ Configuración de editor
│   │
│   ├── 📄 .gitignore (0.78 KB)
│   │   └─ Archivos excluidos de git
│   │
│   ├── 📂 src/
│   │   │
│   │   ├── 📄 index.html (0.71 KB)
│   │   │   └─ Punto de entrada HTML
│   │   │
│   │   ├── 📄 main.ts (0.2 KB)
│   │   │   └─ Bootstrap de Angular
│   │   │
│   │   ├── 📄 test.ts (0.45 KB)
│   │   │   └─ Configuración de testing
│   │   │
│   │   ├── 📄 polyfills.ts (2.31 KB)
│   │   │   └─ Polyfills para navegadores
│   │   │
│   │   ├── 📄 zone-flags.ts (0.2 KB)
│   │   │   └─ Configuración de Zone.js
│   │   │
│   │   ├── 📄 global.scss (1.41 KB)
│   │   │   └─ Estilos globales
│   │   │
│   │   ├── 📂 app/
│   │   │   │
│   │   │   ├── 📄 app.module.ts (0.74 KB) ⭐ MÓDULO RAÍZ
│   │   │   │   └─ Importaciones globales, HttpClientModule
│   │   │   │
│   │   │   ├── 📄 app.component.ts (0.22 KB)
│   │   │   │   └─ Componente raíz
│   │   │   │
│   │   │   ├── 📄 app.component.html (0.06 KB)
│   │   │   │   └─ Template raíz
│   │   │   │
│   │   │   ├── 📄 app.component.scss (0 KB)
│   │   │   │   └─ Estilos raíz
│   │   │   │
│   │   │   ├── 📄 app-routing.module.ts (1.22 KB) ⭐ RUTAS
│   │   │   │   ├─ path: '' → TabsPageModule
│   │   │   │   ├─ path: 'envios-list'
│   │   │   │   ├─ path: 'envio-detalle/:id'
│   │   │   │   ├─ path: 'envio-form'
│   │   │   │   └─ path: 'envio-edit/:id'
│   │   │   │
│   │   │   ├── 📂 services/ (Servicios compartidos)
│   │   │   │   ├── 📄 api.service.ts (0.48 KB) ⭐ CLIENTE HTTP
│   │   │   │   │   └─ Comunicación con Directus
│   │   │   │   │
│   │   │   │   └── 📄 api.spec.ts (0.31 KB)
│   │   │   │       └─ Tests del servicio
│   │   │   │
│   │   │   ├── 📂 tabs/ (Navegación principal)
│   │   │   │   ├── 📄 tabs.page.ts (0.21 KB)
│   │   │   │   ├── 📄 tabs.page.html (0.57 KB)
│   │   │   │   ├── 📄 tabs-routing.module.ts (0.86 KB)
│   │   │   │   └── 📄 tabs.module.ts (0.45 KB)
│   │   │   │
│   │   │   ├── 📂 tab1/ (Pestaña 1)
│   │   │   │   ├── 📄 tab1.page.ts (0.74 KB)
│   │   │   │   ├── 📄 tab1.page.html (0.34 KB)
│   │   │   │   ├── 📄 tab1-routing.module.ts (0.33 KB)
│   │   │   │   └── 📄 tab1.module.ts (0.58 KB)
│   │   │   │
│   │   │   ├── 📂 tab2/ (Pestaña 2)
│   │   │   │   ├── 📄 tab2.page.ts (0.21 KB)
│   │   │   │   ├── 📄 tab2.page.html (0.37 KB)
│   │   │   │   ├── 📄 tab2-routing.module.ts (0.33 KB)
│   │   │   │   └── 📄 tab2.module.ts (0.58 KB)
│   │   │   │
│   │   │   ├── 📂 tab3/ (Pestaña 3)
│   │   │   │   ├── 📄 tab3.page.ts (0.21 KB)
│   │   │   │   ├── 📄 tab3.page.html (0.37 KB)
│   │   │   │   ├── 📄 tab3-routing.module.ts (0.33 KB)
│   │   │   │   └── 📄 tab3.module.ts (0.58 KB)
│   │   │   │
│   │   │   ├── 📂 envios-list/ ⭐ LISTADO DE ENVIOS
│   │   │   │   ├── 📄 envios-list.page.ts (0.89 KB)
│   │   │   │   │   └─ Carga envios con axios
│   │   │   │   ├── 📄 envios-list.page.html (0.82 KB)
│   │   │   │   │   └─ Template con *ngFor
│   │   │   │   ├── 📄 envios-list.module.ts (0.49 KB)
│   │   │   │   ├── 📄 envios-list-routing.module.ts (0.36 KB)
│   │   │   │   └── 📄 envios-list.page.spec.ts (0.46 KB)
│   │   │   │
│   │   │   ├── 📂 envio-detalle/ ⭐ DETALLES DE ENVIO
│   │   │   │   ├── 📄 envio-detalle.page.ts (1.36 KB)
│   │   │   │   │   └─ Recibe :id en rutas
│   │   │   │   ├── 📄 envio-detalle.page.html (1.14 KB)
│   │   │   │   ├── 📄 envio-detalle.module.ts (0.5 KB)
│   │   │   │   ├── 📄 envio-detalle-routing.module.ts (0.36 KB)
│   │   │   │   └── 📄 envio-detalle.page.spec.ts (0.47 KB)
│   │   │   │
│   │   │   ├── 📂 envio-form/ ⭐ CREAR ENVIO
│   │   │   │   ├── 📄 envio-form.page.ts (1.04 KB)
│   │   │   │   │   └─ Formulario nuevo envío
│   │   │   │   ├── 📄 envio-form.page.html (1.19 KB)
│   │   │   │   ├── 📄 envio-form.module.ts (0.48 KB)
│   │   │   │   ├── 📄 envio-form-routing.module.ts (0.35 KB)
│   │   │   │   └── 📄 envio-form.page.spec.ts (0.45 KB)
│   │   │   │
│   │   │   ├── 📂 envio-edit/ ⭐ EDITAR ENVIO
│   │   │   │   ├── 📄 envio-edit.page.ts (1.59 KB)
│   │   │   │   │   └─ Recibe :id en rutas
│   │   │   │   ├── 📄 envio-edit.page.html (1.27 KB)
│   │   │   │   ├── 📄 envio-edit.module.ts (0.48 KB)
│   │   │   │   ├── 📄 envio-edit-routing.module.ts (0.35 KB)
│   │   │   │   └── 📄 envio-edit.page.spec.ts (0.45 KB)
│   │   │   │
│   │   │   ├── 📂 explore-container/ (Componente compartido)
│   │   │   │   ├── 📄 explore-container.component.ts (0.29 KB)
│   │   │   │   ├── 📄 explore-container.component.html (0.18 KB)
│   │   │   │   ├── 📄 explore-container.component.scss (0.31 KB)
│   │   │   │   ├── 📄 explore-container.module.ts (0.45 KB)
│   │   │   │   └── 📄 explore-container.component.spec.ts (0.73 KB)
│   │   │   │
│   │   │   └── 📄 app.component.spec.ts (0.54 KB)
│   │   │
│   │   ├── 📂 environments/
│   │   │   ├── 📄 environment.ts (0.68 KB)
│   │   │   │   └─ Configuración desarrollo
│   │   │   │
│   │   │   └── 📄 environment.prod.ts (0.05 KB)
│   │   │       └─ Configuración producción
│   │   │
│   │   ├── 📂 theme/
│   │   │   └── 📄 variables.scss (0.1 KB)
│   │   │       └─ Variables de Ionic
│   │   │
│   │   └── 📂 assets/
│   │       ├── 📄 shapes.svg (1.15 KB)
│   │       └── 📂 icon/
│   │           └── 📄 favicon.png (0.91 KB)
│   │
│   ├── 📂 .vscode/
│   │   ├── 📄 settings.json (0.11 KB)
│   │   └── 📄 extensions.json (0.06 KB)
│   │
│   └── 📄 package-lock.json (681.21 KB)
│       └─ Lock file de NPM
│
├── 📂 database/
│   ├── 📂 init/
│   │   └── 📄 logistica.sql (23.96 KB) ⭐ ESQUEMA BD
│   │       ├─ Tabla: estados
│   │       ├─ Tabla: municipios
│   │       ├─ Tabla: clientes
│   │       └─ Tabla: telefonocliente
│   │
│   └── (Volúmenes Docker - datos persistentes)
│
├── 📂 node_modules/ (500+ MB - no rastreado en git)
│   └─ Dependencias instaladas de NPM
│
└── 📄 .gitignore
    └─ Excluye: node_modules, .env, etc.
```

---

## 📊 Resumen de Archivos por Tipo

### TypeScript (.ts) - 71 archivos
```
Componentes:           30 archivos
├─ envios-list        4 archivos
├─ envio-detalle      4 archivos
├─ envio-form         4 archivos
├─ envio-edit         4 archivos
├─ tab1, tab2, tab3   9 archivos
├─ tabs              2 archivos
└─ Otros             3 archivos

Servicios:            2 archivos
├─ api.service.ts
└─ api.spec.ts

Configuración:        10 archivos
├─ app.module.ts
├─ app-routing.module.ts
├─ main.ts
├─ polyfills.ts
├─ test.ts
├─ zone-flags.ts
└─ Tsconfig files

Módulos:              15 archivos
└─ *-routing.module.ts
└─ *.module.ts

Tests:               14 archivos
└─ *.spec.ts
```

### HTML (.html) - 15 archivos
```
Templates de Páginas:  10 archivos
├─ envios-list.page.html
├─ envio-detalle.page.html
├─ envio-form.page.html
├─ envio-edit.page.html
├─ tab1-3.page.html
└─ app.component.html

Componentes:         3 archivos
└─ explore-container.component.html

Config:              2 archivos
└─ index.html
└─ Otros
```

### JSON (.json) - 10 archivos
```
Configuración:
├─ package.json
├─ package-lock.json (681 KB)
├─ angular.json
├─ ionic.config.json
├─ tsconfig.json
├─ tsconfig.app.json
├─ tsconfig.spec.json
├─ .eslintrc.json
└─ .vscode/
   ├─ settings.json
   └─ extensions.json
```

### SCSS (.scss) - 15 archivos
```
Estilos:
├─ global.scss
├─ theme/variables.scss
├─ app.component.scss
├─ 12 archivos .page.scss (vacíos en su mayoría)
└─ explore-container.component.scss
```

### SQL (.sql) - 1 archivo
```
Database:
└─ database/init/logistica.sql (23.96 KB)
   ├─ Esquema de base de datos
   ├─ Tablas iniciales
   └─ Relaciones y constraints
```

### Configuration - 5 archivos
```
├─ docker-compose.yml (2.8 KB)
├─ dockerfile
├─ .gitignore
├─ .browserslistrc
├─ .editorconfig
└─ capacitor.config.ts
```

### YAML (.yaml) - 1 archivo
```
└─ .continue/agents/new-config.yaml
```

---

## 🎯 Archivos Críticos (LEER PRIMERO)

### Para Entender la App
1. **logistica/src/app/app-routing.module.ts** (1.22 KB)
   - Define todas las rutas
   - Lazy loading de módulos

2. **logistica/src/app/app.module.ts** (0.74 KB)
   - Importaciones globales
   - Configuración de HttpClient

3. **logistica/src/app/services/api.service.ts** (0.48 KB)
   - Cliente HTTP a Directus
   - Métodos de API

### Para Entender la BD
1. **database/init/logistica.sql** (23.96 KB)
   - Esquema de datos
   - Relaciones

2. **docker-compose.yml** (2.8 KB)
   - Configuración MariaDB
   - Configuración Directus

### Para Desarrollar
1. **logistica/package.json** (2.04 KB)
   - Dependencias

2. **logistica/angular.json** (4.26 KB)
   - Configuración de build

3. **logistica/dockerfile** (4.12 KB)
   - Setup Ionic en Docker

---

## 📈 Estadísticas de Código

```
Conteo Aproximado:

Líneas de TypeScript:    ~3,500 LOC
Líneas de HTML:          ~1,200 LOC
Líneas de SCSS:          ~200 LOC
Líneas de SQL:           ~200 LOC
Líneas de Config:        ~300 LOC
                         ─────────
TOTAL:                   ~5,400 LOC

Dependencias NPM:        ~40+ packages
Componentes:             ~20
Servicios:              ~1 (incompleto)
Módulos:                ~8
Rutas:                  ~7
```

---

## 🔄 Flujo de Desarrollo

**Cuando editas código**:
```
Edita: logistica/src/app/...
   ↓
Docker detecta cambio (polling)
   ↓
Webpack recompila
   ↓
Ionic hot reload
   ↓
Navegador actualiza automáticamente (2-5 segundos)
```

**Archivo a editar por tarea**:

| Tarea | Archivo |
|-------|---------|
| Agregar ruta | `app-routing.module.ts` |
| Crear página | Generar con `ionic generate page` |
| Crear servicio | Generar con `ionic generate service` |
| Cambiar API | `services/api.service.ts` |
| Cambiar BD | `database/init/logistica.sql` |
| Configurar Directus | `docker-compose.yml` |
| Cambiar estilos | Archivos `.scss` |
| Agregar tests | Archivos `.spec.ts` |

---

## 🗂️ Rutas de Importancia

### Código de la Aplicación
```
C:\aplicaciones moviles\docker\logistica\src\app\
├─ LÓGICA DE NEGOCIO
└─ COMPONENTES UI
```

### Configuración
```
C:\aplicaciones moviles\docker\logistica\
├─ BUILDS (angular.json)
├─ TESTING (karma.conf.js)
├─ TYPESCRIPT (tsconfig.json)
└─ LINTING (.eslintrc.json)
```

### Base de Datos
```
C:\aplicaciones moviles\docker\database\
├─ ESQUEMA (init/logistica.sql)
└─ DATOS (volumen Docker mariadb_data)
```

### Docker
```
C:\aplicaciones moviles\docker\
├─ docker-compose.yml
└─ logistica/dockerfile
```

---

## ✅ Checklist de Archivos

**Antes de editar, verifica**:
- [ ] Archivo existe
- [ ] Tienes permisos de escritura
- [ ] No está en .gitignore
- [ ] No es archivo autogenerado
- [ ] Tienes backup (git commit)

**Archivos que NO debes editar**:
- ❌ `package-lock.json` (usar `npm install`)
- ❌ Archivos en `node_modules/`
- ❌ Archivos `.continue/` (Copilot config)
- ❌ `.ionic-setup-complete` (marcador)
- ⚠️ `dockerfile` (solo si cambias base)

**Archivos que DEBES editar**:
- ✅ Código en `src/app/`
- ✅ `package.json` (si agregar dependencias)
- ✅ `database/init/logistica.sql` (si cambiar BD)
- ✅ `docker-compose.yml` (si cambiar config)
- ✅ Archivos de configuración (`angular.json`, etc.)

---

## 🔗 Referencias Cruzadas

| Archivo | Referenciado en | Propósito |
|---------|-----------------|-----------|
| `app.module.ts` | Arranca en `main.ts` | Configuración global |
| `app-routing.module.ts` | Importado en `app.module.ts` | Define rutas |
| `api.service.ts` | Usado en componentes | HTTP client |
| `environment.ts` | Usado en componentes | Config por ambiente |
| `logistica.sql` | Ejecutado al iniciar DB | Inicializa datos |
| `docker-compose.yml` | Control desde terminal | Orquestación |
| `dockerfile` | Referenciado en compose | Build de imagen |

---

## 📝 Notas de Importancia

### Archivo Incompleto
⚠️ **database/init/logistica.sql**
- Contiene: `estados`, `municipios`, `clientes`, `telefonocliente`
- Falta: Tabla `envios` (crítica)

### Archivo Vacío/Minimal
⚠️ **Archivos `.page.scss`** en componentes
- La mayoría están vacíos (0 KB)
- Estilos están en `global.scss`

### Archivo Crítico
⭐ **services/api.service.ts**
- Solo implementa `getEnvios()`
- Falta CRUD completo
- Falta validación de errores

### Archivo de Config
⭐ **docker-compose.yml**
- Contiene credenciales hardcodeadas
- Debe usar `.env` en producción
- CORS demasiado abierto

---

## 🎓 Para Aprender

**Estructura Angular**:
→ Lee: `app.module.ts`, `app-routing.module.ts`, `app.component.ts`

**Lazy Loading**:
→ Lee: `app-routing.module.ts` y cualquier `*-routing.module.ts`

**Servicios HTTP**:
→ Lee: `services/api.service.ts`

**Componentes Ionic**:
→ Lee: Cualquier archivo `.page.ts` y su `.page.html`

**Testing**:
→ Lee: Cualquier archivo `.spec.ts`

**Bases de Datos**:
→ Lee: `database/init/logistica.sql`

**Docker**:
→ Lee: `docker-compose.yml` y `dockerfile`

---

**Total de Archivos Analizados**: 90+  
**Documentación Generada**: 6 archivos  
**Próxima Revisión**: Después de Fase 1 (Seguridad)

¡Lista de archivos completa! 📂
