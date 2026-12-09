# Peregrine Falcon — Guía completa del proyecto

Sistema de logística (envíos, paquetes, flota, choferes, clientes, pagos, incidencias…) con
una app **Ionic + Angular** que habla con una API **Directus** sobre una base **MariaDB**,
todo corriendo en **Docker**.

> Actualizado: diciembre 2026. Si algo de aquí no coincide con el código, manda el código.

---

## Índice

1. [Vista general](#1-vista-general)
2. [Servicios de Docker, puertos y accesos](#2-servicios-de-docker-puertos-y-accesos)
3. [Arrancar, apagar y comandos útiles](#3-arrancar-apagar-y-comandos-útiles)
4. [Estructura de carpetas](#4-estructura-de-carpetas)
5. [Cómo funciona una pantalla (CRUD)](#5-cómo-funciona-una-pantalla-crud)
6. [Sesión, roles y protección de rutas](#6-sesión-roles-y-protección-de-rutas)
7. [Portal de clientes y Flows de Directus](#7-portal-de-clientes-y-flows-de-directus)
8. [Lógica destacada explicada](#8-lógica-destacada-explicada)
9. [Recetas: cómo cambiar cosas](#9-recetas-cómo-cambiar-cosas)
10. [Generar el APK de Android](#10-generar-el-apk-de-android)
11. [Problemas comunes](#11-problemas-comunes)
12. [Instalar desde GitHub y actualizar la base del repositorio](#12-instalar-desde-github-y-actualizar-la-base-del-repositorio)

---

## 1. Vista general

```
 ┌──────────────────────┐   HTTP (JSON)   ┌──────────────────────┐   SQL   ┌──────────────┐
 │  App Ionic/Angular   │ ──────────────▶ │  Directus (API REST) │ ──────▶ │   MariaDB    │
 │  navegador o APK     │ ◀────────────── │  + Flows (lógica)    │ ◀────── │  logistica   │
 └──────────────────────┘                 └──────────────────────┘         └──────────────┘
        :8100                                     :8000                         :3310
```

- **MariaDB** guarda las tablas (`database/init/01-logistica-completo.sql` las crea la primera vez).
- **Directus** lee esas tablas y las expone como API REST automáticamente
  (`/items/<tabla>`), maneja usuarios/login (`/auth/login`), archivos (`/files`, `/assets`)
  y **Flows** (pequeños programas que corren en el servidor).
- **La app** no tiene backend propio: todo lo hace llamando a Directus con un token.

Hay **dos tipos de usuario**:

| Tipo | Qué ve | Ruta |
|---|---|---|
| **Administrador** | Todo el panel: listados, formularios, resumen, catálogos | `/tabs/...` |
| **Cliente** (cualquiera que crea cuenta en "Crear cuenta") | Solo su portal: sus envíos, rastreo, su cuenta | `/portal/...` |

---

## 2. Servicios de Docker, puertos y accesos

Definidos en `docker-compose.yml`:

| Servicio | Contenedor | URL en tu PC | Para qué |
|---|---|---|---|
| `db` | `logistica-db` | `localhost:3310` | MariaDB 11.8 |
| `api` | `logistica-api` | http://localhost:8000 | Directus (API + panel admin web) |
| `app_logistica` | `logistica-ionic` | http://localhost:8100 | La app (ionic serve, recarga en vivo) |
| `cloudbeaver` | `logistica-cloudbeaver` | http://localhost:8978 | Ver/editar la BD con interfaz web |
| `swagger` | `logistica-swagger` | http://localhost:8081 | Documentación de la API |

**Credenciales**

| Dónde | Usuario | Contraseña |
|---|---|---|
| Directus / app (admin) | `admin@applogistica.com` | `admin123` |
| MariaDB | `root` | `root123` |
| CloudBeaver | la que creaste en el asistente inicial | — |

Desde **dentro** de Docker los servicios se ven por su nombre: la BD es `db:3306`,
la API es `http://logistica-api:8055` (por eso en CloudBeaver el host es `db`).

**Volúmenes** (donde vive la información que no se pierde al apagar):

| Volumen | Contenido |
|---|---|
| `mariadb_data` | La base de datos |
| `directus_uploads` | Imágenes subidas (fotos de choferes, vehículos, avatares…) |
| `directus_extensions` | Extensiones de Directus |
| `cloudbeaver_data` | Configuración de CloudBeaver |
| `logistica_node_modules` | Dependencias npm de la app (solo dentro del contenedor) |

> ⚠️ `database/init/01-logistica-completo.sql` **solo se ejecuta la primera vez** que se crea el volumen
> `mariadb_data`. Cambiarlo después no altera una base ya existente (hay que aplicar el
> cambio con SQL o en CloudBeaver).

---

## 3. Arrancar, apagar y comandos útiles

Desde `C:\aplicaciones moviles\docker`:

```bash
docker compose up -d          # levantar todo
docker compose stop           # apagar SIN perder nada
docker compose start          # volver a encender
docker compose ps             # ver qué está corriendo
docker logs -f logistica-ionic   # ver la compilación de la app en vivo
docker logs -f logistica-api     # ver errores de Directus
```

> ❌ **Nunca** `docker compose down -v`: la `-v` borra los volúmenes (base de datos incluida).

Comandos dentro del contenedor de la app:

```bash
docker exec -it logistica-ionic sh        # entrar al contenedor
# ya dentro (/app):
npx ng build --configuration development  # comprobar que compila
npx ng generate page mi-pagina            # crear una página nueva
```

La app en `:8100` se recompila sola al guardar cualquier archivo de `logistica/src`.

---

## 4. Estructura de carpetas

```
docker/
├── docker-compose.yml          ← define los 5 contenedores
├── database/init/01-logistica-completo.sql ← base completa: tablas, datos y config. de Directus (solo primera vez)
├── database/esquema/logistica.sql         ← esquema original comentado (solo referencia, no se ejecuta)
└── logistica/                  ← la app Ionic/Angular
    ├── capacitor.config.ts     ← nombre/id de la app móvil
    ├── angular.json            ← configuraciones de build (development, production, android)
    ├── android/                ← proyecto nativo Android (generado por Capacitor)
    ├── apk/PeregrineFalcon.apk ← último APK generado
    └── src/
        ├── environments/       ← URL de la API e IDs de los Flows
        ├── assets/icon/        ← logo.png, logo-login.png, favicon.png
        ├── theme/variables.scss← colores globales de Ionic
        └── app/
            ├── app.component.* ← menú lateral del administrador
            ├── app-routing.module.ts ← rutas principales + guards
            ├── tabs/           ← contenedor del panel admin y sus rutas hijas
            ├── guard/          ← adminGuard / clienteGuard
            ├── services/       ← TODA la comunicación con Directus y la lógica compartida
            ├── components/     ← toolbar y paginación reutilizables
            ├── login/ registro/← pantallas de acceso (estilo en acceso-comun.scss)
            ├── portal/         ← portal del cliente (mis envíos, rastrear, Mi cuenta)
            ├── perfil/         ← "Mi perfil" del administrador
            ├── resumen/        ← tablero con totales
            ├── <tabla>-list/   ← listado de cada tabla
            ├── <tabla>-form/   ← formulario (modal) para crear/editar
            ├── <tabla>-view/   ← detalle de un registro
            └── *-imagen/       ← pantallas para subir la foto de un registro
```

Estilos compartidos: `formularios-comun.scss` (formularios), `listas-comun.scss` (tarjetas de
listados), `acceso-comun.scss` (login y registro).

### Tablas de la base de datos

| Tabla | Qué guarda | Relaciones principales |
|---|---|---|
| `estados`, `municipios` | Catálogo geográfico | municipio → estado |
| `clientes` | Clientes (nombre, CURP, RFC, correo, foto) | — |
| `telefonocliente`, `direccioncliente` | Teléfonos y domicilios del cliente | → cliente, → municipio |
| `flotas` | Vehículos | — |
| `choferes`, `choferes_flotas` | Choferes y qué vehículos manejan | chofer ↔ vehículo |
| `envios` | Envíos (guía, origen, destino, estado) | → cliente, → direcciones, → vehículo |
| `paquetesdetalle` | Paquetes de cada envío (medidas, peso) | → envío |
| `historialrastreo` | Eventos de rastreo de un envío | → envío |
| `sucursales`, `tbinventarioalmacen` | Sucursales y paquetes en almacén | |
| `tbmantenimiento` | Servicios a vehículos | → flota |
| `incidencias`, `pagos` | Problemas y cobros de envíos | → envío |

El **correo** une la cuenta de login (`directus_users.email`) con su registro en `clientes.cliemail`.
Los clientes **no tienen contraseña en la tabla clientes**: la contraseña vive en Directus.

---

## 5. Cómo funciona una pantalla (CRUD)

Todas las tablas siguen el mismo patrón. Ejemplo con **clientes**:

```
clientes-list/   ──usa──▶  services/clientes.ts  ──HTTP──▶  Directus /items/clientes
     │ abre modal
     ▼
clientes-form/   ──usa──▶  services/clientes.ts (crear / actualizar)
clientes-view/   ──usa──▶  services/clientes.ts (detalle)
```

### 5.1 El servicio (`services/clientes.ts`)

Cada servicio tiene los mismos métodos:

| Método | Petición a Directus |
|---|---|
| `listado(pagina, porPagina, busqueda, campos, extra)` | `GET /items/clientes?page=&limit=&filter=&fields=` |
| `total(busqueda, extra)` | `GET /items/clientes?aggregate[count]=*` (solo cuenta) |
| `detalle(id)` | `GET /items/clientes/:id` |
| `crear(registro)` | `POST /items/clientes` |
| `actualizar(id, registro)` | `PATCH /items/clientes/:id` |
| `eliminar(id)` | `DELETE /items/clientes/:id` |

La **búsqueda** se arma como filtro de Directus con `_or` + `_icontains` (contiene, sin
importar mayúsculas):

```ts
{ _or: [ { clinombre: { _icontains: texto } }, { cliemail: { _icontains: texto } }, ... ] }
```

Si además hay un **filtro rápido** (los segmentos de arriba del listado, definidos en
`services/filtros-listas.ts`), se combinan con `_and`:

```ts
{ _and: [ filtroDelSegmento, filtroDeBusqueda ] }
```

Todas las peticiones salen por `auth.cliente` (un `axios` que agrega automáticamente el
encabezado `Authorization: Bearer <token>`).

Los métodos devuelven `Observable` usando `defer(...)`: la petición no se hace hasta que
alguien se suscribe (en las páginas se usa `firstValueFrom(...)` para esperarla con `await`).

### 5.2 El listado (`clientes-list.page.ts`)

- Variables clave: `paginaActual`, `porPagina`, `busqueda`, `grupoActual`, `campos`.
- `cargarDatos()` pide el `total` y la página actual; la paginación
  (`components/paginacion`) calcula cuántos botones de página mostrar.
- `campos` decide qué columnas y relaciones traer. Ej. en paquetes:
  `'*,fkenvio.idenvio,fkenvio.numeroguia'` trae el paquete y la guía de su envío.
- Botón **+** → abre el formulario como **modal**:

```ts
const modal = await this.modalController.create({
  component: ClientesFormPage,
  componentProps: { id },          // sin id = nuevo; con id = editar
  breakpoints: [0, 1], initialBreakpoint: 1
});
await modal.present();
const { data } = await modal.onDidDismiss();
if (data?.guardado) await this.cargarDatos();   // refresca la lista
```

- Eliminar pide confirmación con `AlertController` y luego llama `eliminar(id)`.
- La apariencia (icono/color de cada estado) sale de `services/apariencia.ts`
  (en el HTML se usa como `ap.colorPago(p.estado_pago)`).

### 5.3 El formulario (`clientes-form.page.ts`)

- Formularios **reactivos** (`FormBuilder` + `Validators`).
- Si recibe `id`, carga el registro y hace `patchValue` (modo edición).
- Al guardar: valida, arma el objeto y llama `crear` o `actualizar`; al terminar cierra el
  modal con `dismiss({ guardado: true })`.
- Los campos con opciones fijas usan `ion-select` con constantes de `services/opciones-*.ts`.

---

## 6. Sesión, roles y protección de rutas

Archivo: `services/auth.ts`.

1. **Login** (`ingresar`): `POST /auth/login` → recibe `access_token`, `refresh_token`
   y `expires`. Se guardan **en memoria** (al recargar la página hay que iniciar sesión otra vez).
2. **Interceptor**: cada petición de `auth.cliente` lleva el token.
3. **Renovar**: si el token venció, `validarSesion()` usa `refresh_token` (`/auth/refresh`).
4. **Registro** (`registrar`): `POST /users/register` con nombre y apellidos. Directus
   le asigna el rol **Cliente** automáticamente.
5. **¿Es admin?** (`esAdmin`): llama al Flow `app-mis-envios`, que responde `admin: true/false`.
   Se consulta una vez por sesión.

Guards (`guard/auth.guard.ts`):

| Guard | Protege | Si no cumple |
|---|---|---|
| `adminGuard` | `/tabs/**`, pantallas de imagen, ejemplos | sin sesión → `/login`; cliente → `/portal` |
| `clienteGuard` | `/portal/**` | sin sesión → `/login`; admin → `/tabs/envios-list` |

---

## 7. Portal de clientes y Flows de Directus

### 7.1 ¿Por qué Flows y no permisos normales?

En esta versión de Directus:

- Los **permisos con filtros** ("solo sus propios registros") son una función restringida.
- Hay un máximo de **5 Flows**.

Solución: el rol **Cliente no tiene permisos sobre las tablas**. Todo lo que hace un cliente
pasa por un **Flow** que:

1. Lee el usuario de la **sesión** (no confía en el correo que mande la app).
2. Busca su cliente por `cliemail = correo de la sesión`.
3. Hace la consulta/cambio con permisos completos, **pero filtrado a ese cliente**.

Así un cliente nunca puede ver ni modificar datos de otro.

### 7.2 Los Flows actuales

| Flow | ID (en `environment.ts`) | Qué hace |
|---|---|---|
| `app-mis-envios` | `flujos.misEnvios` | Devuelve `admin`, datos del usuario, su cliente, teléfonos, direcciones y envíos |
| `app-rastrear` | `flujos.rastrear` | Rastrear un envío por número de guía |
| `app-mi-cuenta` | `flujos.miCuenta` | Todas las acciones del cliente sobre su cuenta |

Se llaman con `POST /flows/trigger/<id>` (o `GET` en mis-envíos).

### 7.3 Cómo funciona `app-mi-cuenta`

La app (`services/portal.ts`) manda un cuerpo con un `tipo`:

| tipo | Ejemplo de cuerpo | Ruta interna |
|---|---|---|
| `registro` | `{tipo:'registro', clinombre, cliapepat, cliapemat, clicurp, clirfc}` | `cli-crear` |
| `datos` | `{tipo:'datos', ...mismos campos}` | `cli-actualizar` |
| `foto` | `{tipo:'foto', foto:'data:image/jpeg;base64,...'}` o `foto:null` | `cli-actualizar` |
| `telefono` | `{tipo:'telefono', id?, accion?:'eliminar', telefono, tipo_telefono}` | `tel-crear / tel-actualizar / tel-eliminar` |
| `direccion` | `{tipo:'direccion', id?, accion?, calle, numex, ..., fkmunicipio}` | `dir-crear / dir-actualizar / dir-eliminar` |
| `municipios` | `{tipo:'municipios'}` | `catalogo` (estados + municipios activos) |

Dentro del Flow:

```
Webhook ─▶ Sesión ─▶ Usuario (email) ─▶ Cliente (por email) ─▶ VALIDAR (código JS)
                                                                    │ decide "ruta"
             ┌───────────── condiciones en cadena ──────────────────┘
             ▼
  cli-crear │ cli-actualizar │ tel-* │ dir-* │ catalogo  ─▶ respuesta {ok, mensaje} / {ok:false, error}
```

- **VALIDAR** revisa todo (CURP, RFC, 10 dígitos, CP de 5 dígitos, tipos permitidos,
  tamaño de foto ≤ 60 KB) y decide la ruta.
- Crear/editar/borrar teléfonos y direcciones filtra por **id + correo del dueño**: si el id
  no es suyo responde *"No se encontró el registro en tu cuenta"*.
- Sin `id` = crear; con `id` = actualizar; `accion:'eliminar'` = borrar.

En la app, `portal.ts` tiene un método por acción (`completarRegistro`, `editarDatos`,
`cambiarFoto`, `guardarTelefono`, `eliminarTelefono`, `guardarDireccion`,
`eliminarDireccion`, `catalogoMunicipios`) y todos usan el privado `miCuenta(cuerpo)`, que
lanza un `Error` con el mensaje del Flow si `ok` es `false`.

`portal.datosCambiados` (un `Subject`) avisa a "Mis envíos" que recargue cuando cambian los datos.

### 7.4 Pantallas del portal

| Archivo | Qué es |
|---|---|
| `portal/portal.page.*` | Contenedor con tabs + panel lateral **"Mi cuenta"** (`ion-menu menuId="portal"`) |
| `portal/mis-envios` | Lista de envíos del cliente; tarjeta "Completa tu registro" si no tiene cliente |
| `portal/rastrear` | Buscar un envío por guía |
| `portal/completar-registro` | Formulario de datos personales (registro y edición) |
| `portal/telefono-form`, `portal/direccion-form` | Modales para agregar/editar teléfono y dirección |

---

## 8. Lógica destacada explicada

### 8.1 Número de guía (`services/envios.ts`)

```ts
'LG' + 8 caracteres aleatorios (crypto.getRandomValues) de un alfabeto sin letras confusas
```

`generarGuia()` genera una y pregunta a Directus si ya existe (`aggregate[count]` con
`numeroguia _eq`). Si existe, intenta otra (hasta 10). Al guardar, si la BD responde
"duplicado" (otro usuario la tomó al mismo tiempo) se genera otra y se reintenta hasta 3 veces.

### 8.2 Paquetes dentro del envío (`envios-form` + `envios.ts`)

- Los paquetes son un **`FormArray`**: cada renglón es un `FormGroup` con largo, ancho, alto,
  peso y código de barras. `agregarPaquete()` / `quitarPaquete(i)`.
- **Cálculos sin errores de redondeo**: `centesimas('12.5')` → `1250` (entero). Se suma en
  enteros y al final se divide entre 100. Volumen en m³ = largo×ancho×alto (cm) / 1,000,000.
- **Guardar todo en una sola petición**: Directus acepta relaciones anidadas.
  - Envío nuevo: `paquetes: [ {...}, {...} ]`.
  - Edición: `prepararPaquetes()` compara con los IDs que había al abrir y arma:

```ts
paquetes: {
  create: [ paquetes sin idpaquete ],     // nuevos
  update: [ paquetes con idpaquete ],     // existentes
  delete: [ ids que estaban y ya no ]     // quitados
}
```

Por eso la pantalla "Paquetes" es solo de consulta: se editan desde su envío.

### 8.3 Claves automáticas de estados (`services/estados.ts`)

`generarClaveEstado(nombre, usadas)`:

1. Limpia el nombre: quita acentos, pasa a MAYÚSCULAS, quita símbolos.
2. Si es una entidad conocida usa su abreviatura (`JALISCO → JAL`, `CIUDAD DE MEXICO → CDMX`).
3. Si no: iniciales de las palabras (sin "DE", "LA"…) o las primeras 3, 4, 5 letras.
4. Escoge la primera que **no esté usada**; si todas lo están, agrega un número (`ABCD2`).

El formulario la recalcula cada vez que cambia el nombre (`valueChanges`) y el campo es de solo lectura.

### 8.4 Claves de municipios (`services/municipios.ts`)

`generarClaveMunicipio(claveEstado, clavesDelEstado, usadas)`: toma el **prefijo de letras**
que ya usan los municipios de ese estado (o la clave del estado), y le pone el siguiente
número con ceros hasta completar 5 caracteres. Ej.: si Jalisco tiene `JAL01…JAL07` → `JAL08`.

### 8.5 Tablero "Resumen" (`services/resumen.ts`)

No descarga registros: usa agregaciones de Directus.

```ts
GET /items/envios?aggregate[count]=*&groupBy[]=estado_actual   → cuántos por estado
GET /items/pagos?aggregate[sum]=monto&filter={estado_pago:{_in:[...]}} → suma de montos
```

Las 6 consultas van en paralelo (`Promise.all`). Los grupos ("En camino", "Con problema"…)
vienen de `GRUPOS_ESTADO` en `estados-envio.ts`, los mismos que usan los filtros del listado.

### 8.6 Colores e iconos (`services/apariencia.ts`)

Funciones puras que reciben un texto y devuelven un color de Ionic o un icono:

```ts
colorPago('Aprobado')    → 'success'
colorPago('Pendiente')   → 'warning'
iconoMetodoPago('SPEI')  → 'swap-horizontal-outline'
```

Normalizan el texto (minúsculas, sin acentos) y buscan palabras clave con `includes`, así
siguen funcionando aunque cambie un poco el texto.

### 8.7 Imágenes

- **Registros (choferes, vehículos, envíos…)**: `ImagenesService.subir(archivo)` → `POST /files`
  devuelve un id, que se guarda en el campo `imagen` del registro. Para mostrar:
  `obtener(id, 200)` pide `/assets/<id>?width=200&height=200&fit=cover` (miniatura).
- **Avatar del administrador**: mismo mecanismo, guardado en `directus_users.avatar`.
- **Foto del cliente**: el cliente no tiene permiso de subir archivos, así que la app la
  **reduce en un canvas a 240 px JPEG** y la guarda como texto `data:image/jpeg;base64,...`
  en `clientes.foto` a través del Flow `app-mi-cuenta`.

### 8.8 Listas predefinidas (ENUM)

Las opciones fijas existen en **dos lugares que deben coincidir**:

1. En la BD: columna `ENUM('Opción A','Opción B',...)` (Directus la muestra como desplegable).
2. En la app: una constante en `services/opciones-*.ts`, `contenido-envio.ts`,
   `estados-envio.ts` o `estados-flota.ts`, usada por el `ion-select`.

| Archivo | Listas |
|---|---|
| `estados-envio.ts` | `ESTADOS_ENVIO`, `GRUPOS_ESTADO` |
| `estados-flota.ts` | `ESTADOS_FLOTA`, `TIPOS_VEHICULO` (con capacidad típica) |
| `contenido-envio.ts` | `CATEGORIAS_PAQUETE`, `TIPOS_CUIDADO` |
| `opciones-incidencia.ts` | `TIPOS_INCIDENCIA`, `NIVELES_GRAVEDAD`, `ESTADOS_INCIDENCIA` |
| `opciones-pago.ts` | `METODOS_PAGO`, `ESTADOS_PAGO` |
| `opciones-operacion.ts` | `TIPOS_SERVICIO`, `ESTADOS_PAQUETE_ALMACEN` |
| `opciones-cliente.ts` | `TIPOS_TELEFONO`, `TIPOS_DOMICILIO` |
| `opciones-sucursal.ts` | `TIPOS_SUCURSAL` |

---

## 9. Recetas: cómo cambiar cosas

### 9.1 Agregar una opción a una lista (ej. nuevo método de pago "PayPal")

1. **BD** (CloudBeaver o SQL) — repite todas las opciones existentes más la nueva:
   ```sql
   ALTER TABLE pagos MODIFY metodo_pago
     ENUM('Efectivo','Tarjeta de Crédito', ... ,'PayPal') NOT NULL;
   ```
2. **App**: agrega `'PayPal'` a `METODOS_PAGO` en `services/opciones-pago.ts`.
3. (Opcional) icono en `apariencia.ts` → `iconoMetodoPago`.
4. (Opcional) en Directus → Configuración → Modelo de datos → pagos → `metodo_pago`,
   agrega la opción al desplegable.
5. Para que una instalación nueva lo tenga, vuelve a generar la base completa (sección 12).

> Si quitas o renombras una opción que ya usan registros, primero actualiza esos registros
> (`UPDATE pagos SET metodo_pago='Nuevo' WHERE metodo_pago='Viejo'`).

### 9.2 Agregar un campo a una tabla (ej. `clientes.fechanacimiento`)

1. BD: `ALTER TABLE clientes ADD fechanacimiento DATE NULL;`
2. Directus lo detecta solo (si no aparece, reinicia: `docker restart logistica-api`).
3. `services/clientes.ts`: agrégalo a las interfaces `ClientesGuardar` y `ClientesDetalle`.
4. `clientes-form.page.ts`: agrégalo al `FormBuilder` y al objeto que se guarda;
   `clientes-form.page.html`: agrega el `ion-input`.
5. `clientes-view` / `clientes-list`: muéstralo donde quieras.
6. Si lo debe ver/editar el cliente en el portal: agrégalo a los `fields` de la operación
   *cliente* del Flow `app-mis-envios` y a la validación de `app-mi-cuenta`.

### 9.3 Cambiar cuántos registros se ven por página

En cada `<tabla>-list.page.ts`: `porPagina: number = 5;`

### 9.4 Cambiar colores, logo o nombre

| Qué | Dónde |
|---|---|
| Color principal morado (`color="personalizado"`, usado en botones, barras y menú) | `src/app/app.component.scss` → variables `--ion-color-personalizado*` |
| Colores de estado (`danger`, `warning`, `success`, `tertiary`…) | Por defecto de Ionic; se sobrescriben en `src/theme/variables.scss` |
| Degradados del portal y "Mi cuenta" | `portal/portal-comun.scss`, `portal/portal.page.scss`, `portal/mis-envios/mis-envios.page.scss` |
| Logo del menú / favicon | `src/assets/icon/logo.png`, `favicon.png` |
| Logo del login | `src/assets/icon/logo-login.png` |
| Nombre en la pestaña | `src/index.html` (`<title>`) |
| Nombre en menú y barra | `app.component.html`, `components/toolbar` |
| Nombre de la app Android | `capacitor.config.ts` (`appName`) y `android/app/src/main/res/values/strings.xml` |
| Icono del APK | `android/app/src/main/res/mipmap-*/ic_launcher*.png` |
| Estilo login/registro | `src/app/acceso-comun.scss` |

### 9.5 Agregar una opción al menú lateral

`app.component.ts` tiene las secciones del menú (`titulo` + lista de `enlaces`). Agrega un
enlace `{ ruta: '/tabs/mi-pagina', texto: 'Mi página', icono: 'cube-outline' }` en la sección
que quieras (la ruta debe existir en `tabs/tabs-routing.module.ts`; los iconos son de
https://ionic.io/ionicons).

### 9.6 Agregar una tabla nueva con su CRUD

1. Crea la tabla en MariaDB.
2. En Directus dale permisos al rol administrador (el admin ya tiene acceso total).
3. Copia un servicio existente (p. ej. `services/estados.ts`), cambia la URL, la llave
   primaria del `sort` y las interfaces.
4. Dentro del contenedor: `npx ng g page nueva-list`, `nueva-form`, `nueva-view`
   (o copia las carpetas de una tabla parecida y renombra).
5. Agrega las rutas en `tabs/tabs-routing.module.ts` y el enlace en el menú.

### 9.7 Cambiar la URL de la API

| Archivo | Se usa en |
|---|---|
| `environments/environment.ts` | `ionic serve` (desarrollo) → `http://localhost:8000` |
| `environments/environment.prod.ts` | `ng build` producción (servidor real) |
| `environments/environment.android.ts` | APK → `http://<IP de tu PC>:8000` |

### 9.8 Modificar un Flow

Directus (http://localhost:8000) → **Flows** → elige el flow → clic en la operación.
Si cambias el ID de un flow (o lo vuelves a crear), actualiza `flujos` en los 3 archivos de
`environments/`. Recuerda: **máximo 5 Flows** (hoy hay 3).

---

## 10. Generar el APK de Android

Requisitos ya instalados: Android Studio (trae Java 21 en `C:\Program Files\Android\Android Studio\jbr`)
y el SDK en `C:\Users\alber\AppData\Local\Android\Sdk`.

1. Revisa la IP de tu PC (`ipconfig` → Wi-Fi → IPv4) y ponla en
   `src/environments/environment.android.ts`.
2. Compila la web y cópiala al proyecto Android (dentro del contenedor):
   ```bash
   docker exec logistica-ionic sh -c "cd /app && npx ng build --configuration android && npx cap sync android"
   ```
3. Si `logistica/node_modules/@capacitor` está vacío en tu PC, cópialo del contenedor
   (Gradle lo necesita):
   ```bash
   docker cp logistica-ionic:/app/node_modules/@capacitor ./logistica/node_modules/
   ```
4. Compila el APK (Git Bash, en `logistica/android`):
   ```bash
   export JAVA_HOME="/c/Program Files/Android/Android Studio/jbr"
   ./gradlew assembleDebug
   ```
5. El resultado queda en `android/app/build/outputs/apk/debug/app-debug.apk`
   (la última copia está en `logistica/apk/PeregrineFalcon.apk`).

Para usarlo: la PC con Docker encendido, el teléfono en la **misma Wi-Fi**, y el puerto 8000
permitido en el firewall de Windows. `capacitor.config.ts` tiene `androidScheme: 'http'` y
`cleartext: true` para que Android permita conectarse a una API sin `https`.

---

## 11. Problemas comunes

| Síntoma | Causa / solución |
|---|---|
| La app pide login al recargar | Normal: el token se guarda en memoria. |
| "Network Error" en todo | Directus apagado → `docker compose start`. |
| Un campo nuevo no aparece en la API | `docker restart logistica-api`. |
| Error de permisos (403) como cliente | El rol Cliente no tiene permisos a propósito; usa un Flow. |
| "flows limit exceeded" | Directus permite 5 Flows; agrega rutas a `app-mi-cuenta` en vez de crear otro. |
| No guarda una opción de lista | El valor no coincide exactamente con el ENUM (mayúsculas/acentos). |
| Cambié el `.sql` de `database/init` y no pasa nada | Solo corre al crear la BD por primera vez. |
| El APK no conecta | IP cambió, otra Wi-Fi, Docker apagado o firewall bloqueando el 8000. |
| Olvidé la contraseña de CloudBeaver | Borrar el volumen `docker_cloudbeaver_data` y reiniciar el contenedor (no toca la BD). |
| No compila tras un cambio | `docker logs --since 2m logistica-ionic` muestra el archivo y la línea. |

---

## 12. Instalar desde GitHub y actualizar la base del repositorio

Los pasos para instalar en otra PC están en el `README.md`. Aquí, cómo **mantener al día la
base que va en el repositorio** cuando cambias tablas, Flows, roles o permisos en Directus.

La configuración de Directus (roles, permisos, Flows, campos, relaciones) **vive dentro de
MariaDB** (tablas `directus_*`), no en archivos. Por eso el repositorio incluye un volcado
completo: `database/init/01-logistica-completo.sql`.

Para regenerarlo con los cambios actuales:

1. Crea una copia temporal de la base, limpia los datos personales y vuélcala
   (sesiones, actividad, historial de cambios, archivos subidos y usuarios reales no deben subirse).
   El procedimiento usado fue:
   ```bash
   docker exec -i logistica-db sh -s <<'EOF2'
   M="mariadb -uroot -proot123"
   $M -e "drop database if exists logistica_export; create database logistica_export;"
   mariadb-dump -uroot -proot123 --single-transaction logistica | $M logistica_export
   $M logistica_export -e "SET FOREIGN_KEY_CHECKS=0;
     TRUNCATE directus_sessions; TRUNCATE directus_activity;
     TRUNCATE directus_revisions; TRUNCATE directus_notifications;
     UPDATE directus_users SET avatar=NULL, last_access=NULL, last_page=NULL, token=NULL;
     DELETE FROM directus_files;"
   # Borra aquí también los usuarios/clientes reales que no quieras publicar.
   { echo "use logistica;"; mariadb-dump -uroot -proot123 --single-transaction --skip-dump-date logistica_export; } > /tmp/base.sql
   $M -e "drop database logistica_export;"
   EOF2
   docker cp logistica-db:/tmp/base.sql database/init/01-logistica-completo.sql
   ```
2. Revisa que no lleve datos privados (`grep` de correos reales) y súbelo con `git add`, `git commit`, `git push`.

> Las imágenes subidas (fotos de choferes, vehículos, avatares) están en el volumen
> `directus_uploads` y **no** van al repositorio; en una instalación nueva esos campos quedan vacíos.
