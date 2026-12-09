# Peregrine Falcon

Sistema de logística (envíos, paquetes, flota, choferes, clientes, pagos e incidencias) con
**Ionic 8 + Angular 20**, **Directus 12** como API y **MariaDB 11.8**, todo en **Docker**.
Incluye un panel de administración y un portal para clientes (rastreo de envíos y su cuenta).

---

## Instalar y levantar en Docker

### 1. Requisitos

- **Docker Desktop** instalado y abierto (Windows / Mac) o Docker + Docker Compose (Linux).
- **Git**.
- Puertos libres en tu PC: `8100`, `8000`, `3310`, `8978`, `8081`.

### 2. Descargar el proyecto

```bash
git clone https://github.com/alberto5391/PeregrineFalcon.git
cd PeregrineFalcon
```

### 3. Levantar todo

```bash
docker compose up -d --build
```

Esto crea 5 contenedores:

| Contenedor | Qué es | URL |
|---|---|---|
| `logistica-db` | Base de datos MariaDB | `localhost:3310` |
| `logistica-api` | Directus (API y panel admin) | http://localhost:8000 |
| `logistica-ionic` | La app | http://localhost:8100 |
| `logistica-cloudbeaver` | Ver/editar la BD | http://localhost:8978 |
| `logistica-swagger` | Documentación de la API | http://localhost:8081 |

### 4. Esperar el primer arranque

La **primera vez** tarda varios minutos:

- **MariaDB** carga `database/init/01-logistica-completo.sql`: crea todas las tablas, los datos
  de ejemplo y la configuración de Directus (roles, permisos y Flows).
- **La app** instala sus dependencias (`npm install`) dentro del contenedor.

Para ver cuándo termina:

```bash
docker logs -f logistica-ionic
```

Cuando aparezca `Compiled successfully` abre **http://localhost:8100** (`Ctrl+C` para salir del log).

### 5. Entrar

| Usuario | Correo | Contraseña |
|---|---|---|
| Administrador | `admin@applogistica.com` | `admin123` |

Para probar el **portal de clientes**, crea una cuenta nueva desde "Crear cuenta" en el login.

Otros accesos: MariaDB `root` / `root123`. CloudBeaver pide crear su propio usuario la primera
vez; para conectarlo a la base usa host `db`, puerto `3306`, usuario `root`, contraseña `root123`.

---

## Uso diario

```bash
docker compose stop      # apagar (no se pierde nada)
docker compose start     # encender
docker compose ps        # ver estado
```

> ⚠️ **No uses** `docker compose down -v`: la `-v` borra los volúmenes y con ellos toda la base
> de datos. Si alguna vez quieres empezar de cero a propósito, ese es el comando.

### Actualizar a la última versión del repositorio

```bash
git pull
docker compose up -d --build
```

Los cambios de código de la app se ven al momento. Los cambios a `database/init` **solo se
aplican en una base nueva** (ver la guía, sección 12).

---

## Problemas frecuentes

| Problema | Solución |
|---|---|
| `port is already allocated` | Otro programa usa ese puerto; ciérralo o cambia el puerto izquierdo en `docker-compose.yml` (ej. `"8101:8100"`). |
| La app no abre en `:8100` | Aún está instalando/compilando: `docker logs -f logistica-ionic`. |
| La app dice "Network Error" | Directus no ha terminado de arrancar: `docker logs logistica-api`. |
| Faltan tablas o Flows | La base ya existía antes; para recrearla: `docker compose down -v` y `docker compose up -d` (borra los datos). |
| Las imágenes de ejemplo no aparecen | Normal: los archivos subidos no van en el repositorio. |

---

## Documentación

La explicación completa (arquitectura, cómo funciona cada parte, lógica del código, cómo
modificar cosas y cómo generar el APK de Android) está en
**[GUIA_DEL_PROYECTO.md](GUIA_DEL_PROYECTO.md)**.

> Las contraseñas de `docker-compose.yml` son solo para desarrollo local; cámbialas antes de
> publicar el sistema en un servidor.
