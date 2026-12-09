# Peregrine Falcon

Sistema de logística (envíos, paquetes, flota, choferes, clientes, pagos e incidencias) con
**Ionic 8 + Angular 20**, **Directus** como API y **MariaDB**, todo en **Docker**.
Incluye un panel de administración y un portal para clientes (rastreo de envíos y su cuenta).

## Arrancar

```bash
docker compose up -d
```

| Servicio | URL |
|---|---|
| App | http://localhost:8100 |
| Directus (API y panel) | http://localhost:8000 |
| CloudBeaver (BD) | http://localhost:8978 |
| Swagger | http://localhost:8081 |

La explicación completa (arquitectura, lógica, cómo modificar y cómo generar el APK) está en
**[GUIA_DEL_PROYECTO.md](GUIA_DEL_PROYECTO.md)**.

> Las contraseñas de `docker-compose.yml` son solo para desarrollo local; cámbialas antes de
> publicar el sistema en un servidor.
