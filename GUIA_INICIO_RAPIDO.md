# 🚀 Guía de Inicio Rápido - Proyecto Logistica

## Requisitos Previos

✅ **Sistema Operativo**: Windows/Linux/macOS  
✅ **Requisitos**:
- Docker & Docker Compose (última versión)
- Git (para clonar/versionado)
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Terminal/PowerShell

### Instalación de Requisitos

**Windows (PowerShell como Admin)**:
```powershell
# Instalar Docker Desktop
choco install docker-desktop -y

# Instalar Git
choco install git -y

# Verificar instalación
docker --version
docker-compose --version
git --version
```

**macOS**:
```bash
# Con Homebrew
brew install docker docker-compose git

# O descargar Docker Desktop desde docker.com
```

**Linux (Ubuntu/Debian)**:
```bash
sudo apt-get update
sudo apt-get install docker.io docker-compose git -y
sudo usermod -aG docker $USER
# Reiniciar sesión para aplicar cambios
```

---

## ⚡ Inicio en 5 Minutos

### 1. Clonar/Preparar el Proyecto
```bash
# Navegar a la carpeta del proyecto
cd "C:\aplicaciones moviles\docker"

# Verificar estructura
ls -la
# Debe ver: docker-compose.yml, logistica/, database/
```

### 2. Crear Archivo .env
```bash
# Crear archivo .env en la raíz (C:\aplicaciones moviles\docker\.env)
# Contenido (copiar/pegar):
```

**Archivo `.env`**:
```env
# Database
MARIADB_ROOT_PASSWORD=root123
MARIADB_DATABASE=logistica
MARIADB_USER=logistica
MARIADB_PASSWORD=logistica123

# Directus
DIRECTUS_SECRET=logistica-directus-clave-2026
DIRECTUS_ADMIN_EMAIL=admin@applogistica.com
DIRECTUS_ADMIN_PASSWORD=admin123
DIRECTUS_PUBLIC_URL=http://localhost:8000

# API
API_URL=http://localhost:8000

# App
NODE_ENV=development
```

### 3. Iniciar Docker Compose
```bash
# PowerShell / Terminal
cd "C:\aplicaciones moviles\docker"

# Iniciar en background
docker-compose up -d

# Ver logs (Ctrl+C para salir)
docker-compose logs -f

# Esperar ~2 minutos a que arranque todo
```

### 4. Verificar Servicios

**Chequear salud**:
```bash
# Ver containers activos
docker-compose ps

# Debe mostrar 5 containers: db, api, cloudbeaver, swagger, app_logistica
# Estado: "running" o "healthy"
```

**Desde el navegador**:
- ✅ App Ionic: http://localhost:8100 (disponible en ~1 minuto)
- ✅ API Directus: http://localhost:8000
- ✅ Base de Datos: http://localhost:8978 (CloudBeaver)
- ✅ Documentación API: http://localhost:8081 (Swagger)

### 5. Acceder a la Aplicación
```
Abre navegador → http://localhost:8100
Verás: App Ionic con navegación por tabs
Espera 30 segundos a que cargue completamente
```

---

## 🎯 Primeros Pasos en la App

### Ver Listado de Envios
1. Abre http://localhost:8100
2. Navega a **"Envios List"** (si está disponible)
3. Click en **"Cargar Envios"** o similar
4. Espera a que carguen los datos

### Administrar Base de Datos
**CloudBeaver** (GUI para MySQL):
1. Abre http://localhost:8978
2. Crea una nueva conexión a `db:3306`
3. Usuario: `root`, Contraseña: `root123`
4. Verás tablas: `clientes`, `estados`, `municipios`, `envios` (si existe)

### Ver Especificación API
**Swagger**:
1. Abre http://localhost:8081
2. Verá esquema de Directus
3. Todos los endpoints disponibles: `/items/envios`, `/items/clientes`, etc.

### Admin de Directus
**Panel Admin**:
1. Abre http://localhost:8000
2. Email: `admin@applogistica.com`
3. Contraseña: `admin123`
4. Puede crear/editar colecciones, usuarios, permisos

---

## 🛠️ Comandos Útiles Desarrollo

### Logs y Debugging
```bash
# Ver todos los logs
docker-compose logs

# Logs de un servicio específico
docker-compose logs api          # Logs de Directus
docker-compose logs db           # Logs de BD
docker-compose logs app_logistica # Logs de Ionic

# Logs en tiempo real (sigue nuevas líneas)
docker-compose logs -f api

# Últimas 100 líneas
docker-compose logs --tail=100 api

# Con timestamps
docker-compose logs -t api
```

### Acceder a Contenedores
```bash
# Terminal en contenedor de BD
docker-compose exec db bash
# Dentro del contenedor:
mysql -u root -proot123 logistica
# Ver tablas:
# SHOW TABLES;
# EXIT;

# Terminal en contenedor de Directus
docker-compose exec api bash
# Ver variables y logs

# Terminal en Ionic
docker-compose exec app_logistica sh
npm --version
```

### Reiniciar Servicios
```bash
# Reiniciar todo
docker-compose restart

# Reiniciar un servicio específico
docker-compose restart api

# Parar específico (sigue corriendo otros)
docker-compose stop api

# Iniciar el que está parado
docker-compose start api

# Parar todo pero mantener volúmenes
docker-compose stop

# Iniciar todo de nuevo
docker-compose start
```

### Limpiar y Reset
```bash
# Parar y eliminar contenedores (mantiene datos)
docker-compose down

# Parar, eliminar contenedores Y eliminar volúmenes (⚠️ PIERDE DATOS)
docker-compose down -v

# Limpiar imágenes no usadas
docker image prune -a

# Ver tamaño de volúmenes
docker volume ls
```

### Reconstruir Contenedores
```bash
# Después de cambiar docker-compose.yml o Dockerfile
docker-compose down
docker-compose up --build -d

# Forzar reconstrucción sin caché
docker-compose up --build --force-rm -d
```

---

## 📝 Desarrollo del Código

### Editar Código Ionic
```bash
# El código está en volumen compartido
# Cambios en C:\aplicaciones moviles\docker\logistica\src\
# → Se actualizan en VIVO en el contenedor

# Archivo: logistica/src/app/envios-list/envios-list.page.ts
# Edita y guarda → Ionic recargará automáticamente
# En navegador: Verás cambios en ~2-5 segundos
```

### Crear Nueva Página
```bash
# Dentro del contenedor Ionic
docker-compose exec app_logistica ionic generate page mipagina

# O localmente si tienes Ionic CLI
ionic generate page mipagina

# Esto crea:
# - logistica/src/app/mipagina/mipagina.page.ts
# - logistica/src/app/mipagina/mipagina.page.html
# - logistica/src/app/mipagina/mipagina.page.scss
# - logistica/src/app/mipagina/mipagina.page.spec.ts
# - logistica/src/app/mipagina/mipagina-routing.module.ts
# - logistica/src/app/mipagina/mipagina.module.ts
```

### Instalar Paquetes NPM
```bash
# Dentro del contenedor
docker-compose exec app_logistica npm install axios-retry

# O editar manualmente logistica/package.json y:
# docker-compose restart app_logistica
```

### Ver Cambios en Vivo
```bash
# Terminal 1: Seguir logs de Ionic
docker-compose logs -f app_logistica

# Terminal 2: Editar archivos en VS Code
# C:\aplicaciones moviles\docker\logistica\src\...

# En navegador (Terminal 3):
# http://localhost:8100 recarga automáticamente
```

---

## 🔍 Troubleshooting

### "Port already in use"
```bash
# Cambiar puerto en docker-compose.yml
# De:
ports:
  - "8100:8100"

# A:
ports:
  - "8101:8100"

# O detener aplicación que usa puerto:
# En Windows (PowerShell admin):
Get-Process -Id (Get-NetTCPConnection -LocalPort 8100).OwningProcess | Stop-Process

# En Linux/Mac:
lsof -ti:8100 | xargs kill -9
```

### "API no responde"
```bash
# Verificar que Directus esté corriendo
docker-compose ps api

# Ver logs
docker-compose logs api

# Si hay error, reiniciar
docker-compose restart api

# Esperar ~10 segundos y probar nuevamente
curl http://localhost:8000
```

### "BD no conecta"
```bash
# Verificar container DB
docker-compose ps db

# Check health
docker inspect logistica-db | grep -A 5 Health

# Ver logs
docker-compose logs db

# Reiniciar BD
docker-compose restart db

# Esperar healthcheck (≈1 minuto)
```

### "Ionic no actualiza cambios"
```bash
# Hot reload puede estar deshabilitado

# Solución 1: Forzar reload en navegador (Ctrl+F5 o Cmd+Shift+R)

# Solución 2: Reiniciar dev server
docker-compose restart app_logistica

# Solución 3: Verificar que polling esté habilitado en docker-compose.yml
# Debe estar: CHOKIDAR_USEPOLLING: "true"
```

### "npm install tarda"
```bash
# Primera ejecución descarga ~500MB
# Puede tomar 5-15 minutos dependiendo de conexión

# Si se detiene, reiniciar:
docker-compose restart app_logistica

# Ver progreso:
docker-compose logs -f app_logistica
```

---

## 📊 Monitoreo de Recursos

```bash
# Ver consumo de CPU/RAM en tiempo real
docker stats

# Ver consumo por container
docker stats --no-stream

# Limpiar contenedores/imágenes no usadas (libera espacio)
docker system prune -a

# Ver tamaño de volúmenes
docker volume ls -v
```

---

## 🔐 Seguridad en Desarrollo

⚠️ **IMPORTANTE - NO USAR EN PRODUCCIÓN**:

```
Credenciales actuales:
- Root DB: root123
- Directus Admin: admin123
- CORS: Abierto a todo

Para DESARROLLO está bien, pero ANTES DE PRODUCCIÓN:
1. Cambiar todas las contraseñas
2. Generar secret de Directus (64+ caracteres)
3. Restringir CORS a dominios específicos
4. Usar HTTPS
5. Implementar autenticación real
```

Ver: `HALLAZGOS_Y_RECOMENDACIONES.md` para detalles.

---

## 📚 Recursos y Documentación

### Sitios Oficiales
- **Ionic Framework**: https://ionicframework.com/docs
- **Angular 20**: https://angular.io
- **Directus API**: https://docs.directus.io/
- **MariaDB**: https://mariadb.com/docs/
- **Docker Compose**: https://docs.docker.com/compose/

### Documentación del Proyecto
- `ANALISIS_PROYECTO.md` - Visión general completa
- `ARQUITECTURA_DETALLES.md` - Componentes técnicos detallados
- `HALLAZGOS_Y_RECOMENDACIONES.md` - Problemas y soluciones

### Ejemplos de Código
Buscar en carpetas:
- `logistica/src/app/envios-list/` - Ejemplo de listado
- `logistica/src/app/services/` - Servicio API
- `logistica/src/app/app.module.ts` - Configuración

---

## ✅ Checklist de Inicio

- [ ] Docker Desktop instalado y ejecutándose
- [ ] Archivo `.env` creado en raíz del proyecto
- [ ] `docker-compose up -d` ejecutado
- [ ] Esperar 2 minutos para que todo inicie
- [ ] http://localhost:8100 cargando en navegador
- [ ] Ver logs: `docker-compose logs -f`
- [ ] Acceder a CloudBeaver: http://localhost:8978
- [ ] Acceder a Swagger: http://localhost:8081
- [ ] Editar un archivo en `logistica/src/` y ver cambios en tiempo real
- [ ] ¡Listo para desarrollar! 🎉

---

## 💬 Preguntas Frecuentes

### P: ¿Dónde está la base de datos?
**R**: En MariaDB (puerto 3310). Usa CloudBeaver (http://localhost:8978) o línea de comandos.

### P: ¿Cómo agregar más datos?
**R**: 
- Por Directus Admin UI: http://localhost:8000
- Por SQL: `docker-compose exec db mysql -u root -proot123 logistica`
- Por API REST: POST requests a `http://localhost:8000/items/...`

### P: ¿Cómo cambiar puerto de la app?
**R**: En `docker-compose.yml`, línea de `app_logistica`:
```yaml
ports:
  - "8101:8100"  # Puerto externo:puerto interno
```

### P: ¿Dónde se guardan los datos?
**R**: En volúmenes Docker (`mariadb_data`, etc.). Si haces `docker-compose down -v`, se pierden.

### P: ¿Cómo acceder a internet desde la app?
**R**: Ya funciona. La app puede hacer requests a cualquier servidor externo.

### P: ¿Cómo probar en teléfono?
**R**: Próximamente con Capacitor Android/iOS. Ver `HALLAZGOS_Y_RECOMENDACIONES.md`.

---

## 🎯 Próximos Tutoriales

1. **Crear tu primera API**: Agregar nueva tabla a BD
2. **Autenticación**: Implementar login en Ionic
3. **Formularios**: Validar datos con Reactive Forms
4. **Testing**: Pruebas unitarias con Jasmine
5. **Build Android**: Generar APK con Capacitor

---

**Versión**: 1.0  
**Última actualización**: 2026-12-08  
**Estado**: LISTO PARA USAR ✅

¡Bienvenido al proyecto Logistica! 🚀
