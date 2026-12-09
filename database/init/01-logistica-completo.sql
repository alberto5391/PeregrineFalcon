-- Base completa de Peregrine Falcon: tablas de la app, datos de ejemplo y configuración
-- de Directus (roles, permisos, Flows, campos). Se carga sola la primera vez que arranca MariaDB.
use logistica;
/*M!999999\- enable the sandbox mode */ 
-- MariaDB dump 10.20-11.8.9-MariaDB, for debian-linux-gnu (x86_64)
--
-- Host: localhost    Database: logistica_export
-- ------------------------------------------------------
-- Server version	11.8.9-MariaDB-ubu2404

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*M!100616 SET @OLD_NOTE_VERBOSITY=@@NOTE_VERBOSITY, NOTE_VERBOSITY=0 */;

--
-- Table structure for table `choferes`
--

DROP TABLE IF EXISTS `choferes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `choferes` (
  `idchofer` int(11) NOT NULL AUTO_INCREMENT,
  `nombrechofer` varchar(100) NOT NULL,
  `apellidopat` varchar(100) NOT NULL,
  `apellidomat` varchar(100) NOT NULL,
  `numlicencia` varchar(20) NOT NULL,
  `vigencialicencia` date NOT NULL,
  `activo` tinyint(1) DEFAULT 1,
  `imagen` char(36) DEFAULT NULL,
  PRIMARY KEY (`idchofer`),
  UNIQUE KEY `numlicencia` (`numlicencia`),
  KEY `choferes_imagen_foreign` (`imagen`),
  CONSTRAINT `choferes_imagen_foreign` FOREIGN KEY (`imagen`) REFERENCES `directus_files` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `choferes`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `choferes` WRITE;
/*!40000 ALTER TABLE `choferes` DISABLE KEYS */;
INSERT INTO `choferes` VALUES
(1,'Roberto','Mendoza','Solis','LIC-FED-782910','2027-05-15',1,NULL),
(2,'Fernando','Gómez','Alvarado','LIC-FED-849201','2028-02-20',1,NULL),
(3,'Jorge','Navarro','Rios','LIC-EST-192834','2026-11-30',1,NULL),
(4,'Ricardo','Paredes','Domínguez','LIC-FED-930182','2027-09-10',1,NULL),
(5,'Héctor','Villanueva','Cruz','LIC-FED-482019','2028-06-18',1,NULL),
(6,'Manuel','Estrada','Peña','LIC-EST-573920','2026-12-05',1,NULL),
(7,'Alejandro','Rosas','Gutiérrez','LIC-FED-610293','2027-03-25',1,NULL),
(8,'Gabriel','Salazar','Mejía','LIC-FED-394820','2028-10-14',1,NULL),
(9,'Arturo','Montes','Campos','LIC-EST-829104','2027-08-01',1,NULL),
(10,'Javier','Becerra','Lara','LIC-FED-750192','2028-01-22',1,NULL),
(12,'d','dd','f','D','2026-12-24',1,NULL);
/*!40000 ALTER TABLE `choferes` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `choferes_flotas`
--

DROP TABLE IF EXISTS `choferes_flotas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `choferes_flotas` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `choferes_id` int(11) DEFAULT NULL,
  `flotas_id` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `choferes_flotas_flotas_id_foreign` (`flotas_id`),
  KEY `choferes_flotas_choferes_id_foreign` (`choferes_id`),
  CONSTRAINT `choferes_flotas_choferes_id_foreign` FOREIGN KEY (`choferes_id`) REFERENCES `choferes` (`idchofer`) ON DELETE CASCADE,
  CONSTRAINT `choferes_flotas_flotas_id_foreign` FOREIGN KEY (`flotas_id`) REFERENCES `flotas` (`idvehiculo`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `choferes_flotas`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `choferes_flotas` WRITE;
/*!40000 ALTER TABLE `choferes_flotas` DISABLE KEYS */;
INSERT INTO `choferes_flotas` VALUES
(5,12,4);
/*!40000 ALTER TABLE `choferes_flotas` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `clientes`
--

DROP TABLE IF EXISTS `clientes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `clientes` (
  `idcliente` int(11) NOT NULL AUTO_INCREMENT,
  `clinombre` varchar(100) NOT NULL,
  `cliapepat` varchar(50) NOT NULL,
  `cliapemat` varchar(50) NOT NULL,
  `cliemail` varchar(150) NOT NULL,
  `clirfc` varchar(13) DEFAULT NULL,
  `clicurp` varchar(18) NOT NULL,
  `activo` tinyint(1) DEFAULT 1,
  `fecha` timestamp NULL DEFAULT current_timestamp(),
  `actufecha` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `foto` text DEFAULT NULL,
  PRIMARY KEY (`idcliente`),
  UNIQUE KEY `cliemail` (`cliemail`),
  UNIQUE KEY `clicurp` (`clicurp`),
  UNIQUE KEY `clirfc` (`clirfc`)
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `clientes`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `clientes` WRITE;
/*!40000 ALTER TABLE `clientes` DISABLE KEYS */;
INSERT INTO `clientes` VALUES
(1,'Juan','Hernández','López','juan.hernandez@example.com','HELJ8506151A1','HELJ850615HMCRPN01',1,'2026-11-13 22:41:31','2026-12-09 00:51:42',NULL),
(2,'María','García','Martínez','maria.garcia@example.com','GAMM9002202B2','GAMM900220MMCRTL02',1,'2026-11-13 22:41:31','2026-11-13 22:41:31',NULL),
(3,'Carlos','Rodríguez','Pérez','carlos.rodriguez@example.com','ROPC7811053C3','ROPC781105HMCRRN03',1,'2026-11-13 22:41:31','2026-11-13 22:41:31',NULL),
(4,'Ana','González','Sánchez','ana.gonzalez@example.com','GOSA9208124D4','GOSA920812MMCSNN04',1,'2026-11-13 22:41:31','2026-12-09 20:17:37',NULL),
(5,'Luis','Ramírez','Torres','luis.ramirez@example.com','RATL8804035E5','RATL880403HMCRMR05',1,'2026-11-13 22:41:31','2026-11-13 22:41:31',NULL),
(6,'Laura','Flores','Díaz','laura.flores@example.com','FODL9512256F6','FODL951225MMCLRN06',1,'2026-11-13 22:41:31','2026-11-13 22:41:31',NULL),
(7,'José','Morales','Vargas','jose.morales@example.com','MOVJ8307197G7','MOVJ830719HMCRRS07',1,'2026-11-13 22:41:31','2026-11-13 22:41:31',NULL),
(8,'Sofía','Castillo','Mendoza','sofia.castillo@example.com','CAMS9703308H8','CAMS970330MMCSDF08',1,'2026-11-13 22:41:31','2026-11-13 22:41:31',NULL),
(9,'Miguel','Jiménez','Ortiz','miguel.jimenez@example.com','JIOM8109149I9','JIOM810914HMCMNZ09',1,'2026-11-13 22:41:31','2026-11-13 22:41:31',NULL),
(10,'Elena','Silva','Castro','elena.silva@example.com','SICE9401080J0','SICE940108MMCLTN10',1,'2026-11-13 22:41:31','2026-11-13 22:41:31',NULL);
/*!40000 ALTER TABLE `clientes` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `direccioncliente`
--

DROP TABLE IF EXISTS `direccioncliente`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `direccioncliente` (
  `iddircliente` int(11) NOT NULL AUTO_INCREMENT,
  `fkcli` int(11) NOT NULL,
  `tipo_domicilio` enum('Casa','Departamento','Casa de Descanso','Oficina','Trabajo','Local Comercial','Bodega','Fiscal','Otro') NOT NULL DEFAULT 'Casa',
  `calle` varchar(150) NOT NULL,
  `numex` varchar(20) NOT NULL,
  `numint` varchar(20) DEFAULT NULL,
  `colonia` varchar(150) NOT NULL,
  `codigopostal` varchar(10) NOT NULL,
  `fkmunicipio` int(11) NOT NULL,
  `referencias` text NOT NULL,
  PRIMARY KEY (`iddircliente`),
  KEY `fkcli` (`fkcli`),
  KEY `fkmunicipio` (`fkmunicipio`),
  CONSTRAINT `direccioncliente_ibfk_1` FOREIGN KEY (`fkcli`) REFERENCES `clientes` (`idcliente`),
  CONSTRAINT `direccioncliente_ibfk_2` FOREIGN KEY (`fkmunicipio`) REFERENCES `municipios` (`idmunicipio`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `direccioncliente`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `direccioncliente` WRITE;
/*!40000 ALTER TABLE `direccioncliente` DISABLE KEYS */;
INSERT INTO `direccioncliente` VALUES
(1,1,'Casa','Av. Francisco I. Madero','124',NULL,'Centro','20000',1,'Entre calle Morelos y Zaragoza, portón negro'),
(2,1,'Oficina','República de Brasil','450','Piso 3','Las Américas','20230',1,'Frente al parque principal, edificio de cristal'),
(3,2,'Casa','Ignacio Allende','88','Int 2','San Cayetano','20010',2,'A un costado de la panadería El Globo'),
(4,3,'Trabajo','Paseo de los Héroes','1020','Oficina 4B','Zona Urbana Río Tijuana','22010',4,'Torre ejecutiva, acceso por estacionamiento subterráneo'),
(5,4,'Casa de Descanso','Paseo Costero','512',NULL,'Playas de Tijuana','22500',4,'Casa blanca con palmeras frente al malecón'),
(6,5,'Fiscal','Av. Álvaro Obregón','300','Despacho 1','Nueva','21100',3,'Edificio comercial frente a la glorieta'),
(7,6,'Casa','Calle 5 de Mayo','77',NULL,'El Esterito','23020',5,'Portón verde con timbre visible'),
(8,7,'Bodega','Calle 10','1504','Bodega C','San Román','24040',6,'Junto a la gasolinera, cortina metálica gris'),
(9,8,'Casa','Boulevard Belisario Domínguez','890','Apto 12','Las Terrazas','29000',7,'Conjunto residencial con caseta de vigilancia'),
(10,9,'Oficina','Calle Colima','245','Depto 402','Roma Norte','06700',10,'Fachada de ladrillo rojo, entre Tonalá y Monterrey');
/*!40000 ALTER TABLE `direccioncliente` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `directus_access`
--

DROP TABLE IF EXISTS `directus_access`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `directus_access` (
  `id` char(36) NOT NULL,
  `role` char(36) DEFAULT NULL,
  `user` char(36) DEFAULT NULL,
  `policy` char(36) NOT NULL,
  `sort` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `directus_access_role_foreign` (`role`),
  KEY `directus_access_user_foreign` (`user`),
  KEY `directus_access_policy_foreign` (`policy`),
  CONSTRAINT `directus_access_policy_foreign` FOREIGN KEY (`policy`) REFERENCES `directus_policies` (`id`) ON DELETE CASCADE,
  CONSTRAINT `directus_access_role_foreign` FOREIGN KEY (`role`) REFERENCES `directus_roles` (`id`) ON DELETE CASCADE,
  CONSTRAINT `directus_access_user_foreign` FOREIGN KEY (`user`) REFERENCES `directus_users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `directus_access`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `directus_access` WRITE;
/*!40000 ALTER TABLE `directus_access` DISABLE KEYS */;
INSERT INTO `directus_access` VALUES
('999ab316-4579-41f6-b61f-8be8f2ace7a7','8e29d7a6-979d-4693-884a-653d20117ef3',NULL,'cee66e22-2072-439d-ae28-fb0602041cbf',NULL),
('b06397e9-33c3-46d1-bb9a-1be6a81247d0',NULL,NULL,'abf8a154-5b1c-4a46-ac9c-7300570f4f17',1),
('f6fdfbbc-2007-46f2-b8b8-66e1bd428c2c','5d10ebdf-c040-49cf-9b91-5afdf9fae3ef',NULL,'19f80a2f-a4dd-428c-8978-ae9e67f60e2e',NULL);
/*!40000 ALTER TABLE `directus_access` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `directus_activity`
--

DROP TABLE IF EXISTS `directus_activity`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `directus_activity` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `action` varchar(45) NOT NULL,
  `user` char(36) DEFAULT NULL,
  `timestamp` timestamp NOT NULL DEFAULT current_timestamp(),
  `ip` varchar(50) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `collection` varchar(64) NOT NULL,
  `item` varchar(255) NOT NULL,
  `origin` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `directus_activity_collection_foreign` (`collection`),
  KEY `directus_activity_timestamp_index` (`timestamp`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `directus_activity`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `directus_activity` WRITE;
/*!40000 ALTER TABLE `directus_activity` DISABLE KEYS */;
/*!40000 ALTER TABLE `directus_activity` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `directus_collections`
--

DROP TABLE IF EXISTS `directus_collections`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `directus_collections` (
  `collection` varchar(64) NOT NULL,
  `icon` varchar(64) DEFAULT NULL,
  `note` text DEFAULT NULL,
  `display_template` varchar(255) DEFAULT NULL,
  `hidden` tinyint(1) NOT NULL DEFAULT 0,
  `singleton` tinyint(1) NOT NULL DEFAULT 0,
  `translations` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`translations`)),
  `archive_field` varchar(64) DEFAULT NULL,
  `archive_app_filter` tinyint(1) NOT NULL DEFAULT 1,
  `archive_value` varchar(255) DEFAULT NULL,
  `unarchive_value` varchar(255) DEFAULT NULL,
  `sort_field` varchar(64) DEFAULT NULL,
  `accountability` varchar(255) DEFAULT 'all',
  `color` varchar(255) DEFAULT NULL,
  `item_duplication_fields` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`item_duplication_fields`)),
  `sort` int(11) DEFAULT NULL,
  `group` varchar(64) DEFAULT NULL,
  `collapse` varchar(255) NOT NULL DEFAULT 'open',
  `preview_url` varchar(255) DEFAULT NULL,
  `versioning` tinyint(1) NOT NULL DEFAULT 0,
  `status` varchar(255) NOT NULL DEFAULT 'active',
  `autosave_revision_interval` float(8,2) DEFAULT NULL,
  PRIMARY KEY (`collection`),
  KEY `directus_collections_group_foreign` (`group`),
  CONSTRAINT `directus_collections_group_foreign` FOREIGN KEY (`group`) REFERENCES `directus_collections` (`collection`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `directus_collections`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `directus_collections` WRITE;
/*!40000 ALTER TABLE `directus_collections` DISABLE KEYS */;
INSERT INTO `directus_collections` VALUES
('choferes',NULL,NULL,NULL,0,0,NULL,NULL,1,NULL,NULL,NULL,'all',NULL,NULL,NULL,NULL,'open',NULL,0,'active',NULL),
('choferes_flotas','import_export','Union M2M choferes <-> flotas',NULL,1,0,NULL,NULL,1,NULL,NULL,NULL,'all',NULL,NULL,NULL,NULL,'open',NULL,0,'active',NULL),
('clientes',NULL,NULL,NULL,0,0,NULL,NULL,1,NULL,NULL,NULL,'all',NULL,NULL,NULL,NULL,'open',NULL,0,'active',NULL),
('direccioncliente',NULL,NULL,NULL,0,0,NULL,NULL,1,NULL,NULL,NULL,'all',NULL,NULL,NULL,NULL,'open',NULL,0,'active',NULL),
('ejemplos_campos','dynamic_form','Manual 17: campos de formulario',NULL,0,0,NULL,NULL,1,NULL,NULL,NULL,'all',NULL,NULL,NULL,NULL,'open',NULL,0,'active',NULL),
('envios',NULL,NULL,NULL,0,0,NULL,NULL,1,NULL,NULL,NULL,'all',NULL,NULL,NULL,NULL,'open',NULL,0,'active',NULL),
('estados',NULL,NULL,NULL,0,0,NULL,NULL,1,NULL,NULL,NULL,'all',NULL,NULL,NULL,NULL,'open',NULL,0,'active',NULL),
('flotas',NULL,NULL,NULL,0,0,NULL,NULL,1,NULL,NULL,NULL,'all',NULL,NULL,NULL,NULL,'open',NULL,0,'active',NULL),
('historialrastreo',NULL,NULL,NULL,0,0,NULL,NULL,1,NULL,NULL,NULL,'all',NULL,NULL,NULL,NULL,'open',NULL,0,'active',NULL),
('incidencias',NULL,NULL,NULL,0,0,NULL,NULL,1,NULL,NULL,NULL,'all',NULL,NULL,NULL,NULL,'open',NULL,0,'active',NULL),
('municipios',NULL,NULL,NULL,0,0,NULL,NULL,1,NULL,NULL,NULL,'all',NULL,NULL,NULL,NULL,'open',NULL,0,'active',NULL),
('origenes_ejemplo','category','Cat�logo del manual 17','{{nombre}}',0,0,NULL,NULL,1,NULL,NULL,NULL,'all',NULL,NULL,NULL,NULL,'open',NULL,0,'active',NULL),
('pagos',NULL,NULL,NULL,0,0,NULL,NULL,1,NULL,NULL,NULL,'all',NULL,NULL,NULL,NULL,'open',NULL,0,'active',NULL),
('paquetesdetalle',NULL,NULL,NULL,0,0,NULL,NULL,1,NULL,NULL,NULL,'all',NULL,NULL,NULL,NULL,'open',NULL,0,'active',NULL),
('sucursales',NULL,NULL,NULL,0,0,NULL,NULL,1,NULL,NULL,NULL,'all',NULL,NULL,NULL,NULL,'open',NULL,0,'active',NULL),
('tbinventarioalmacen',NULL,NULL,NULL,0,0,NULL,NULL,1,NULL,NULL,NULL,'all',NULL,NULL,NULL,NULL,'open',NULL,0,'active',NULL),
('tbmantenimiento',NULL,NULL,NULL,0,0,NULL,NULL,1,NULL,NULL,NULL,'all',NULL,NULL,NULL,NULL,'open',NULL,0,'active',NULL),
('telefonocliente',NULL,NULL,NULL,0,0,NULL,NULL,1,NULL,NULL,NULL,'all',NULL,NULL,NULL,NULL,'open',NULL,0,'active',NULL);
/*!40000 ALTER TABLE `directus_collections` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `directus_comments`
--

DROP TABLE IF EXISTS `directus_comments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `directus_comments` (
  `id` char(36) NOT NULL,
  `collection` varchar(64) NOT NULL,
  `item` varchar(255) NOT NULL,
  `comment` text NOT NULL,
  `date_created` timestamp NULL DEFAULT current_timestamp(),
  `date_updated` timestamp NULL DEFAULT current_timestamp(),
  `user_created` char(36) DEFAULT NULL,
  `user_updated` char(36) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `directus_comments_user_created_foreign` (`user_created`),
  KEY `directus_comments_user_updated_foreign` (`user_updated`),
  CONSTRAINT `directus_comments_user_created_foreign` FOREIGN KEY (`user_created`) REFERENCES `directus_users` (`id`) ON DELETE SET NULL,
  CONSTRAINT `directus_comments_user_updated_foreign` FOREIGN KEY (`user_updated`) REFERENCES `directus_users` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `directus_comments`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `directus_comments` WRITE;
/*!40000 ALTER TABLE `directus_comments` DISABLE KEYS */;
/*!40000 ALTER TABLE `directus_comments` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `directus_dashboards`
--

DROP TABLE IF EXISTS `directus_dashboards`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `directus_dashboards` (
  `id` char(36) NOT NULL,
  `name` varchar(255) NOT NULL,
  `icon` varchar(64) NOT NULL DEFAULT 'dashboard',
  `note` text DEFAULT NULL,
  `date_created` timestamp NULL DEFAULT current_timestamp(),
  `user_created` char(36) DEFAULT NULL,
  `color` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `directus_dashboards_user_created_foreign` (`user_created`),
  CONSTRAINT `directus_dashboards_user_created_foreign` FOREIGN KEY (`user_created`) REFERENCES `directus_users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `directus_dashboards`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `directus_dashboards` WRITE;
/*!40000 ALTER TABLE `directus_dashboards` DISABLE KEYS */;
/*!40000 ALTER TABLE `directus_dashboards` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `directus_deployment_projects`
--

DROP TABLE IF EXISTS `directus_deployment_projects`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `directus_deployment_projects` (
  `id` char(36) NOT NULL,
  `deployment` char(36) NOT NULL,
  `external_id` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `date_created` timestamp NULL DEFAULT current_timestamp(),
  `user_created` char(36) DEFAULT NULL,
  `url` varchar(255) DEFAULT NULL,
  `framework` varchar(255) DEFAULT NULL,
  `deployable` tinyint(1) NOT NULL DEFAULT 1,
  PRIMARY KEY (`id`),
  UNIQUE KEY `directus_deployment_projects_deployment_external_id_unique` (`deployment`,`external_id`),
  KEY `directus_deployment_projects_user_created_foreign` (`user_created`),
  CONSTRAINT `directus_deployment_projects_deployment_foreign` FOREIGN KEY (`deployment`) REFERENCES `directus_deployments` (`id`) ON DELETE CASCADE,
  CONSTRAINT `directus_deployment_projects_user_created_foreign` FOREIGN KEY (`user_created`) REFERENCES `directus_users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `directus_deployment_projects`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `directus_deployment_projects` WRITE;
/*!40000 ALTER TABLE `directus_deployment_projects` DISABLE KEYS */;
/*!40000 ALTER TABLE `directus_deployment_projects` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `directus_deployment_runs`
--

DROP TABLE IF EXISTS `directus_deployment_runs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `directus_deployment_runs` (
  `id` char(36) NOT NULL,
  `project` char(36) NOT NULL,
  `external_id` varchar(255) NOT NULL,
  `target` varchar(255) NOT NULL,
  `date_created` timestamp NULL DEFAULT current_timestamp(),
  `user_created` char(36) DEFAULT NULL,
  `status` varchar(255) DEFAULT NULL,
  `url` varchar(255) DEFAULT NULL,
  `started_at` timestamp NULL DEFAULT NULL,
  `completed_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `directus_deployment_runs_project_foreign` (`project`),
  KEY `directus_deployment_runs_user_created_foreign` (`user_created`),
  CONSTRAINT `directus_deployment_runs_project_foreign` FOREIGN KEY (`project`) REFERENCES `directus_deployment_projects` (`id`) ON DELETE CASCADE,
  CONSTRAINT `directus_deployment_runs_user_created_foreign` FOREIGN KEY (`user_created`) REFERENCES `directus_users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `directus_deployment_runs`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `directus_deployment_runs` WRITE;
/*!40000 ALTER TABLE `directus_deployment_runs` DISABLE KEYS */;
/*!40000 ALTER TABLE `directus_deployment_runs` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `directus_deployments`
--

DROP TABLE IF EXISTS `directus_deployments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `directus_deployments` (
  `id` char(36) NOT NULL,
  `provider` varchar(255) NOT NULL,
  `credentials` text DEFAULT NULL,
  `options` text DEFAULT NULL,
  `date_created` timestamp NULL DEFAULT current_timestamp(),
  `user_created` char(36) DEFAULT NULL,
  `webhook_ids` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`webhook_ids`)),
  `webhook_secret` varchar(255) DEFAULT NULL,
  `last_synced_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `directus_deployments_provider_unique` (`provider`),
  KEY `directus_deployments_user_created_foreign` (`user_created`),
  CONSTRAINT `directus_deployments_user_created_foreign` FOREIGN KEY (`user_created`) REFERENCES `directus_users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `directus_deployments`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `directus_deployments` WRITE;
/*!40000 ALTER TABLE `directus_deployments` DISABLE KEYS */;
/*!40000 ALTER TABLE `directus_deployments` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `directus_extensions`
--

DROP TABLE IF EXISTS `directus_extensions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `directus_extensions` (
  `enabled` tinyint(1) NOT NULL DEFAULT 1,
  `id` char(36) NOT NULL,
  `folder` varchar(255) NOT NULL,
  `source` varchar(255) NOT NULL,
  `bundle` char(36) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `directus_extensions`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `directus_extensions` WRITE;
/*!40000 ALTER TABLE `directus_extensions` DISABLE KEYS */;
/*!40000 ALTER TABLE `directus_extensions` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `directus_fields`
--

DROP TABLE IF EXISTS `directus_fields`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `directus_fields` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `collection` varchar(64) NOT NULL,
  `field` varchar(64) NOT NULL,
  `special` varchar(64) DEFAULT NULL,
  `interface` varchar(64) DEFAULT NULL,
  `options` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`options`)),
  `display` varchar(64) DEFAULT NULL,
  `display_options` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`display_options`)),
  `readonly` tinyint(1) NOT NULL DEFAULT 0,
  `hidden` tinyint(1) NOT NULL DEFAULT 0,
  `sort` int(10) unsigned DEFAULT NULL,
  `width` varchar(30) DEFAULT 'full',
  `translations` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`translations`)),
  `note` text DEFAULT NULL,
  `conditions` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`conditions`)),
  `required` tinyint(1) DEFAULT 0,
  `group` varchar(64) DEFAULT NULL,
  `validation` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`validation`)),
  `validation_message` text DEFAULT NULL,
  `searchable` tinyint(1) NOT NULL DEFAULT 1,
  PRIMARY KEY (`id`),
  KEY `directus_fields_collection_foreign` (`collection`)
) ENGINE=InnoDB AUTO_INCREMENT=54 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `directus_fields`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `directus_fields` WRITE;
/*!40000 ALTER TABLE `directus_fields` DISABLE KEYS */;
INSERT INTO `directus_fields` VALUES
(1,'envios','fkdirecciondestino',NULL,NULL,NULL,NULL,NULL,0,0,NULL,'full',NULL,NULL,NULL,0,NULL,NULL,NULL,1),
(2,'choferes_flotas','id',NULL,NULL,NULL,NULL,NULL,0,1,1,'full',NULL,NULL,NULL,0,NULL,NULL,NULL,1),
(3,'choferes_flotas','choferes_id',NULL,NULL,NULL,NULL,NULL,0,0,2,'full',NULL,NULL,NULL,0,NULL,NULL,NULL,1),
(4,'choferes_flotas','flotas_id',NULL,NULL,NULL,NULL,NULL,0,0,3,'full',NULL,NULL,NULL,0,NULL,NULL,NULL,1),
(5,'choferes','vehiculos','m2m','list-m2m',NULL,NULL,NULL,0,0,1,'full',NULL,'Vehiculos que puede manejar',NULL,0,NULL,NULL,NULL,1),
(6,'flotas','imagen','file','file-image',NULL,NULL,NULL,0,0,1,'full',NULL,'Foto del vehiculo',NULL,0,NULL,NULL,NULL,1),
(7,'choferes','imagen','file','file-image',NULL,NULL,NULL,0,0,2,'full',NULL,'Foto del chofer o de su licencia',NULL,0,NULL,NULL,NULL,1),
(8,'incidencias','imagen','file','file-image',NULL,NULL,NULL,0,0,1,'full',NULL,'Foto de evidencia',NULL,0,NULL,NULL,NULL,1),
(9,'envios','imagen','file','file-image',NULL,NULL,NULL,0,0,1,'full',NULL,'Foto de la entrega o firma de recibido',NULL,0,NULL,NULL,NULL,1),
(10,'pagos','imagen','file','file-image',NULL,NULL,NULL,0,0,1,'full',NULL,'Foto del comprobante o ticket',NULL,0,NULL,NULL,NULL,1),
(11,'tbmantenimiento','imagen','file','file-image',NULL,NULL,NULL,0,0,1,'full',NULL,'Foto de la factura del taller',NULL,0,NULL,NULL,NULL,1),
(12,'origenes_ejemplo','id',NULL,'input',NULL,NULL,NULL,1,1,1,'full',NULL,NULL,NULL,0,NULL,NULL,NULL,1),
(13,'origenes_ejemplo','codigo',NULL,'input',NULL,NULL,NULL,0,0,2,'full',NULL,NULL,NULL,1,NULL,NULL,NULL,1),
(14,'origenes_ejemplo','nombre',NULL,'input',NULL,NULL,NULL,0,0,3,'full',NULL,NULL,NULL,1,NULL,NULL,NULL,1),
(15,'ejemplos_campos','id',NULL,'input',NULL,NULL,NULL,1,1,1,'full',NULL,NULL,NULL,0,NULL,NULL,NULL,1),
(16,'ejemplos_campos','nombre',NULL,'input',NULL,NULL,NULL,0,0,2,'full',NULL,NULL,NULL,1,NULL,NULL,NULL,1),
(17,'ejemplos_campos','correo',NULL,'input',NULL,NULL,NULL,0,0,3,'full',NULL,NULL,NULL,1,NULL,NULL,NULL,1),
(18,'ejemplos_campos','telefono',NULL,'input',NULL,NULL,NULL,0,0,4,'full',NULL,NULL,NULL,0,NULL,NULL,NULL,1),
(19,'ejemplos_campos','sitio_web',NULL,'input',NULL,NULL,NULL,0,0,5,'full',NULL,NULL,NULL,0,NULL,NULL,NULL,1),
(20,'ejemplos_campos','descripcion',NULL,'input-multiline',NULL,NULL,NULL,0,0,6,'full',NULL,NULL,NULL,0,NULL,NULL,NULL,1),
(21,'ejemplos_campos','edad',NULL,'input',NULL,NULL,NULL,0,0,7,'full',NULL,NULL,NULL,0,NULL,NULL,NULL,1),
(22,'ejemplos_campos','monto',NULL,'input',NULL,NULL,NULL,0,0,8,'full',NULL,NULL,NULL,1,NULL,NULL,NULL,1),
(23,'ejemplos_campos','tipo',NULL,'select-dropdown','{\"choices\":[{\"text\":\"Curso\",\"value\":\"curso\"},{\"text\":\"Taller\",\"value\":\"taller\"}]}',NULL,NULL,0,0,9,'full',NULL,NULL,NULL,1,NULL,NULL,NULL,1),
(24,'ejemplos_campos','modalidad',NULL,'select-radio','{\"choices\":[{\"text\":\"Presencial\",\"value\":\"presencial\"},{\"text\":\"En l�nea\",\"value\":\"en_linea\"}]}',NULL,NULL,0,0,10,'full',NULL,NULL,NULL,1,NULL,NULL,NULL,1),
(25,'ejemplos_campos','tecnologias','cast-json','select-multiple-dropdown','{\"choices\":[{\"text\":\"Ionic\",\"value\":\"ionic\"},{\"text\":\"Angular\",\"value\":\"angular\"},{\"text\":\"Directus\",\"value\":\"directus\"}]}',NULL,NULL,0,0,11,'full',NULL,NULL,NULL,1,NULL,NULL,NULL,1),
(26,'ejemplos_campos','canales','cast-json','select-multiple-checkbox','{\"choices\":[{\"text\":\"Correo\",\"value\":\"correo\"},{\"text\":\"WhatsApp\",\"value\":\"whatsapp\"}]}',NULL,NULL,0,0,12,'full',NULL,NULL,NULL,1,NULL,NULL,NULL,1),
(27,'ejemplos_campos','acepta_terminos','cast-boolean','boolean',NULL,NULL,NULL,0,0,13,'full',NULL,NULL,NULL,0,NULL,NULL,NULL,1),
(28,'ejemplos_campos','recibir_avisos','cast-boolean','boolean',NULL,NULL,NULL,0,0,14,'full',NULL,NULL,NULL,0,NULL,NULL,NULL,1),
(29,'ejemplos_campos','prioridad',NULL,'slider','{\"minValue\":0,\"maxValue\":10,\"stepInterval\":1}',NULL,NULL,0,0,15,'full',NULL,NULL,NULL,0,NULL,NULL,NULL,1),
(30,'ejemplos_campos','fecha_evento',NULL,'datetime',NULL,NULL,NULL,0,0,16,'full',NULL,NULL,NULL,0,NULL,NULL,NULL,1),
(31,'ejemplos_campos','hora_evento',NULL,'datetime',NULL,NULL,NULL,0,0,17,'full',NULL,NULL,NULL,0,NULL,NULL,NULL,1),
(32,'ejemplos_campos','estado',NULL,'select-dropdown','{\"choices\":[{\"text\":\"Pendiente\",\"value\":\"pendiente\"},{\"text\":\"Confirmado\",\"value\":\"confirmado\"},{\"text\":\"Cancelado\",\"value\":\"cancelado\"}]}',NULL,NULL,1,0,18,'full',NULL,NULL,NULL,0,NULL,NULL,NULL,1),
(33,'ejemplos_campos','origen','m2o','select-dropdown-m2o','{\"template\":\"{{nombre}}\"}','related-values','{\"template\":\"{{nombre}}\"}',1,0,19,'full',NULL,NULL,NULL,1,NULL,NULL,NULL,1),
(34,'ejemplos_campos','fecha_envio',NULL,'datetime',NULL,NULL,NULL,0,0,20,'full',NULL,NULL,NULL,1,NULL,NULL,NULL,1),
(35,'ejemplos_campos','fecha_creacion','date-created','datetime',NULL,NULL,NULL,1,0,21,'full',NULL,NULL,NULL,0,NULL,NULL,NULL,1),
(36,'envios','paquetes','o2m','list-o2m','{\"template\":\"{{codigobarras}} � {{pesokg}} kg\"}',NULL,NULL,0,0,2,'full',NULL,'Paquetes del env�o (manual 19)',NULL,0,NULL,NULL,NULL,1),
(37,'historialrastreo','estado',NULL,'select-dropdown','{\"choices\":[{\"text\":\"Pendiente de Preparaci�n\",\"value\":\"Pendiente de Preparaci�n\"},{\"text\":\"Empacado\",\"value\":\"Empacado\"},{\"text\":\"Listo para Recolecci�n\",\"value\":\"Listo para Recolecci�n\"},{\"text\":\"En Centro de Distribuci�n\",\"value\":\"En Centro de Distribuci�n\"},{\"text\":\"En Tr�nsito\",\"value\":\"En Tr�nsito\"},{\"text\":\"En Ruta de Entrega\",\"value\":\"En Ruta de Entrega\"},{\"text\":\"Intento Fallido de Entrega\",\"value\":\"Intento Fallido de Entrega\"},{\"text\":\"Entregado\",\"value\":\"Entregado\"},{\"text\":\"Devuelto\",\"value\":\"Devuelto\"},{\"text\":\"Cancelado\",\"value\":\"Cancelado\"}]}',NULL,NULL,0,0,NULL,'full',NULL,NULL,NULL,0,NULL,NULL,NULL,1),
(38,'envios','estado_actual',NULL,'select-dropdown','{\"choices\":[{\"text\":\"Pendiente de Preparaci�n\",\"value\":\"Pendiente de Preparaci�n\"},{\"text\":\"Empacado\",\"value\":\"Empacado\"},{\"text\":\"Listo para Recolecci�n\",\"value\":\"Listo para Recolecci�n\"},{\"text\":\"En Centro de Distribuci�n\",\"value\":\"En Centro de Distribuci�n\"},{\"text\":\"En Tr�nsito\",\"value\":\"En Tr�nsito\"},{\"text\":\"En Ruta de Entrega\",\"value\":\"En Ruta de Entrega\"},{\"text\":\"Intento Fallido de Entrega\",\"value\":\"Intento Fallido de Entrega\"},{\"text\":\"Entregado\",\"value\":\"Entregado\"},{\"text\":\"Devuelto\",\"value\":\"Devuelto\"},{\"text\":\"Cancelado\",\"value\":\"Cancelado\"}]}',NULL,NULL,0,0,NULL,'full',NULL,NULL,NULL,0,NULL,NULL,NULL,1),
(39,'historialrastreo','fksucursal',NULL,'select-dropdown-m2o','{\"template\":\"{{nombresucursal}}\"}',NULL,NULL,0,0,NULL,'full',NULL,NULL,NULL,0,NULL,NULL,NULL,1),
(40,'envios','categoria_paquete',NULL,'select-dropdown','{\"choices\":[{\"text\":\"Electrónica y Computación\",\"value\":\"Electrónica y Computación\"},{\"text\":\"Ropa y Calzado\",\"value\":\"Ropa y Calzado\"},{\"text\":\"Alimentos y Bebidas\",\"value\":\"Alimentos y Bebidas\"},{\"text\":\"Hogar y Muebles\",\"value\":\"Hogar y Muebles\"},{\"text\":\"Farmacia y Salud\",\"value\":\"Farmacia y Salud\"},{\"text\":\"Herramientas y Ferretería\",\"value\":\"Herramientas y Ferretería\"},{\"text\":\"Automotriz y Refacciones\",\"value\":\"Automotriz y Refacciones\"},{\"text\":\"Deportes y Aire Libre\",\"value\":\"Deportes y Aire Libre\"},{\"text\":\"Papelería y Oficina\",\"value\":\"Papelería y Oficina\"},{\"text\":\"Documentos\",\"value\":\"Documentos\"},{\"text\":\"Juguetes y Bebés\",\"value\":\"Juguetes y Bebés\"},{\"text\":\"Otros\",\"value\":\"Otros\"}]}',NULL,NULL,0,0,NULL,'full',NULL,NULL,NULL,0,NULL,NULL,NULL,1),
(41,'envios','tipo_cuidado',NULL,'select-dropdown','{\"choices\":[{\"text\":\"Estándar / Sin Cuidados Especiales\",\"value\":\"Estándar / Sin Cuidados Especiales\"},{\"text\":\"Frágil - Manejo Delicado\",\"value\":\"Frágil - Manejo Delicado\"},{\"text\":\"Mantener en Refrigeración (2°C a 8°C)\",\"value\":\"Mantener en Refrigeración (2°C a 8°C)\"},{\"text\":\"Congelación (-18°C o menor)\",\"value\":\"Congelación (-18°C o menor)\"},{\"text\":\"Mantener en Lugar Seco / Proteger de Humedad\",\"value\":\"Mantener en Lugar Seco / Proteger de Humedad\"},{\"text\":\"Proteger de la Luz Solar Directa\",\"value\":\"Proteger de la Luz Solar Directa\"},{\"text\":\"Material Peligroso / Inflamable\",\"value\":\"Material Peligroso / Inflamable\"},{\"text\":\"Este Lado Hacia Arriba\",\"value\":\"Este Lado Hacia Arriba\"}]}',NULL,NULL,0,0,NULL,'full',NULL,NULL,NULL,0,NULL,NULL,NULL,1),
(42,'flotas','tipo_vehiculo',NULL,'select-dropdown','{\"choices\":[{\"text\":\"Motocicleta de Reparto\",\"value\":\"Motocicleta de Reparto\"},{\"text\":\"Automóvil de Reparto\",\"value\":\"Automóvil de Reparto\"},{\"text\":\"Pick-up Ligera\",\"value\":\"Pick-up Ligera\"},{\"text\":\"Pick-up Mediana\",\"value\":\"Pick-up Mediana\"},{\"text\":\"Van de Carga\",\"value\":\"Van de Carga\"},{\"text\":\"Camión Ligero (3.5 Ton)\",\"value\":\"Camión Ligero (3.5 Ton)\"},{\"text\":\"Camión Refrigerado (3.5 Ton)\",\"value\":\"Camión Refrigerado (3.5 Ton)\"},{\"text\":\"Camión Rabón\",\"value\":\"Camión Rabón\"},{\"text\":\"Camión Torton\",\"value\":\"Camión Torton\"},{\"text\":\"Tractocamión (Tráiler)\",\"value\":\"Tractocamión (Tráiler)\"}]}',NULL,NULL,0,0,NULL,'full',NULL,NULL,NULL,0,NULL,NULL,NULL,1),
(43,'incidencias','tipo_incidencia',NULL,'select-dropdown','{\"choices\":[{\"text\":\"Retraso en la Entrega\",\"value\":\"Retraso en la Entrega\"},{\"text\":\"Destinatario Ausente\",\"value\":\"Destinatario Ausente\"},{\"text\":\"Dirección Incorrecta\",\"value\":\"Dirección Incorrecta\"},{\"text\":\"Rechazo del Destinatario\",\"value\":\"Rechazo del Destinatario\"},{\"text\":\"Paquete Dañado\",\"value\":\"Paquete Dañado\"},{\"text\":\"Paquete Extraviado\",\"value\":\"Paquete Extraviado\"},{\"text\":\"Robo\",\"value\":\"Robo\"},{\"text\":\"Avería del Vehículo\",\"value\":\"Avería del Vehículo\"},{\"text\":\"Accidente Vial\",\"value\":\"Accidente Vial\"},{\"text\":\"Clima Adverso\",\"value\":\"Clima Adverso\"},{\"text\":\"Otro\",\"value\":\"Otro\"}]}',NULL,NULL,0,0,NULL,'full',NULL,NULL,NULL,0,NULL,NULL,NULL,1),
(44,'incidencias','nivel_gravedad',NULL,'select-dropdown','{\"choices\":[{\"text\":\"Baja\",\"value\":\"Baja\"},{\"text\":\"Media\",\"value\":\"Media\"},{\"text\":\"Alta\",\"value\":\"Alta\"},{\"text\":\"Crítica\",\"value\":\"Crítica\"}]}',NULL,NULL,0,0,NULL,'full',NULL,NULL,NULL,0,NULL,NULL,NULL,1),
(45,'incidencias','estado_incidencia',NULL,'select-dropdown','{\"choices\":[{\"text\":\"Abierta\",\"value\":\"Abierta\"},{\"text\":\"En Investigación\",\"value\":\"En Investigación\"},{\"text\":\"En Proceso\",\"value\":\"En Proceso\"},{\"text\":\"Resuelta\",\"value\":\"Resuelta\"},{\"text\":\"Cerrada\",\"value\":\"Cerrada\"}]}',NULL,NULL,0,0,NULL,'full',NULL,NULL,NULL,0,NULL,NULL,NULL,1),
(46,'pagos','metodo_pago',NULL,'select-dropdown','{\"choices\":[{\"text\":\"Efectivo\",\"value\":\"Efectivo\"},{\"text\":\"Tarjeta de Crédito\",\"value\":\"Tarjeta de Crédito\"},{\"text\":\"Tarjeta de Débito\",\"value\":\"Tarjeta de Débito\"},{\"text\":\"Transferencia SPEI\",\"value\":\"Transferencia SPEI\"},{\"text\":\"Depósito Bancario\",\"value\":\"Depósito Bancario\"},{\"text\":\"Pago en Tienda de Conveniencia\",\"value\":\"Pago en Tienda de Conveniencia\"}]}',NULL,NULL,0,0,NULL,'full',NULL,NULL,NULL,0,NULL,NULL,NULL,1),
(47,'pagos','estado_pago',NULL,'select-dropdown','{\"choices\":[{\"text\":\"Pendiente\",\"value\":\"Pendiente\"},{\"text\":\"En Proceso\",\"value\":\"En Proceso\"},{\"text\":\"Aprobado\",\"value\":\"Aprobado\"},{\"text\":\"Rechazado\",\"value\":\"Rechazado\"},{\"text\":\"Reembolsado\",\"value\":\"Reembolsado\"},{\"text\":\"Cancelado\",\"value\":\"Cancelado\"}]}',NULL,NULL,0,0,NULL,'full',NULL,NULL,NULL,0,NULL,NULL,NULL,1),
(48,'tbmantenimiento','tipo_servicio',NULL,'select-dropdown','{\"choices\":[{\"text\":\"Preventivo\",\"value\":\"Preventivo\"},{\"text\":\"Correctivo\",\"value\":\"Correctivo\"},{\"text\":\"Afinación\",\"value\":\"Afinación\"},{\"text\":\"Cambio de Aceite\",\"value\":\"Cambio de Aceite\"},{\"text\":\"Frenos\",\"value\":\"Frenos\"},{\"text\":\"Llantas\",\"value\":\"Llantas\"},{\"text\":\"Suspensión\",\"value\":\"Suspensión\"},{\"text\":\"Motor\",\"value\":\"Motor\"},{\"text\":\"Transmisión\",\"value\":\"Transmisión\"},{\"text\":\"Eléctrico\",\"value\":\"Eléctrico\"},{\"text\":\"Hojalatería y Pintura\",\"value\":\"Hojalatería y Pintura\"},{\"text\":\"Verificación Vehicular\",\"value\":\"Verificación Vehicular\"},{\"text\":\"Otro\",\"value\":\"Otro\"}]}',NULL,NULL,0,0,NULL,'full',NULL,NULL,NULL,0,NULL,NULL,NULL,1),
(49,'tbinventarioalmacen','estado_paquete',NULL,'select-dropdown','{\"choices\":[{\"text\":\"Recibido\",\"value\":\"Recibido\"},{\"text\":\"Clasificado\",\"value\":\"Clasificado\"},{\"text\":\"En almacén\",\"value\":\"En almacén\"},{\"text\":\"Empacado\",\"value\":\"Empacado\"},{\"text\":\"En tránsito\",\"value\":\"En tránsito\"},{\"text\":\"En reparto\",\"value\":\"En reparto\"},{\"text\":\"Entregado\",\"value\":\"Entregado\"},{\"text\":\"Retenido\",\"value\":\"Retenido\"},{\"text\":\"Devuelto\",\"value\":\"Devuelto\"}]}',NULL,NULL,0,0,NULL,'full',NULL,NULL,NULL,0,NULL,NULL,NULL,1),
(50,'telefonocliente','tipo_telefono',NULL,'select-dropdown','{\"choices\":[{\"text\":\"Móvil\",\"value\":\"Móvil\"},{\"text\":\"WhatsApp\",\"value\":\"WhatsApp\"},{\"text\":\"Personal\",\"value\":\"Personal\"},{\"text\":\"Casa\",\"value\":\"Casa\"},{\"text\":\"Oficina\",\"value\":\"Oficina\"},{\"text\":\"Trabajo\",\"value\":\"Trabajo\"},{\"text\":\"Emergencia\",\"value\":\"Emergencia\"},{\"text\":\"Otro\",\"value\":\"Otro\"}]}',NULL,NULL,0,0,NULL,'full',NULL,NULL,NULL,0,NULL,NULL,NULL,1),
(51,'direccioncliente','tipo_domicilio',NULL,'select-dropdown','{\"choices\":[{\"text\":\"Casa\",\"value\":\"Casa\"},{\"text\":\"Departamento\",\"value\":\"Departamento\"},{\"text\":\"Casa de Descanso\",\"value\":\"Casa de Descanso\"},{\"text\":\"Oficina\",\"value\":\"Oficina\"},{\"text\":\"Trabajo\",\"value\":\"Trabajo\"},{\"text\":\"Local Comercial\",\"value\":\"Local Comercial\"},{\"text\":\"Bodega\",\"value\":\"Bodega\"},{\"text\":\"Fiscal\",\"value\":\"Fiscal\"},{\"text\":\"Otro\",\"value\":\"Otro\"}]}',NULL,NULL,0,0,NULL,'full',NULL,NULL,NULL,0,NULL,NULL,NULL,1),
(52,'sucursales','tipo_sucursal',NULL,'select-dropdown','{\"choices\":[{\"text\":\"Matriz / Corporativo\",\"value\":\"Matriz / Corporativo\"},{\"text\":\"Centro de Distribución (CEDIS)\",\"value\":\"Centro de Distribución (CEDIS)\"},{\"text\":\"Hub Logístico\",\"value\":\"Hub Logístico\"},{\"text\":\"Centro de Clasificación\",\"value\":\"Centro de Clasificación\"},{\"text\":\"Almacén Regional\",\"value\":\"Almacén Regional\"},{\"text\":\"Centro de Devoluciones\",\"value\":\"Centro de Devoluciones\"},{\"text\":\"Sucursal Operativa\",\"value\":\"Sucursal Operativa\"},{\"text\":\"Punto de Entrega / Mostrador\",\"value\":\"Punto de Entrega / Mostrador\"}]}',NULL,NULL,0,0,NULL,'full',NULL,NULL,NULL,0,NULL,NULL,NULL,1),
(53,'clientes','foto',NULL,'input-multiline',NULL,NULL,NULL,0,1,1,'full',NULL,'Foto de perfil del cliente (data URL JPEG reducida). La sube el propio cliente desde el portal.',NULL,0,NULL,NULL,NULL,1);
/*!40000 ALTER TABLE `directus_fields` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `directus_files`
--

DROP TABLE IF EXISTS `directus_files`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `directus_files` (
  `id` char(36) NOT NULL,
  `storage` varchar(255) NOT NULL,
  `filename_disk` varchar(255) DEFAULT NULL,
  `filename_download` varchar(255) NOT NULL,
  `title` varchar(255) DEFAULT NULL,
  `type` varchar(255) DEFAULT NULL,
  `folder` char(36) DEFAULT NULL,
  `uploaded_by` char(36) DEFAULT NULL,
  `created_on` timestamp NOT NULL DEFAULT current_timestamp(),
  `modified_by` char(36) DEFAULT NULL,
  `modified_on` timestamp NOT NULL DEFAULT current_timestamp(),
  `charset` varchar(50) DEFAULT NULL,
  `filesize` bigint(20) DEFAULT NULL,
  `width` int(10) unsigned DEFAULT NULL,
  `height` int(10) unsigned DEFAULT NULL,
  `duration` int(10) unsigned DEFAULT NULL,
  `embed` varchar(200) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `location` text DEFAULT NULL,
  `tags` text DEFAULT NULL,
  `metadata` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`metadata`)),
  `focal_point_x` int(11) DEFAULT NULL,
  `focal_point_y` int(11) DEFAULT NULL,
  `tus_id` varchar(64) DEFAULT NULL,
  `tus_data` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`tus_data`)),
  `uploaded_on` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `directus_files_uploaded_by_foreign` (`uploaded_by`),
  KEY `directus_files_modified_by_foreign` (`modified_by`),
  KEY `directus_files_folder_foreign` (`folder`),
  CONSTRAINT `directus_files_folder_foreign` FOREIGN KEY (`folder`) REFERENCES `directus_folders` (`id`) ON DELETE SET NULL,
  CONSTRAINT `directus_files_modified_by_foreign` FOREIGN KEY (`modified_by`) REFERENCES `directus_users` (`id`),
  CONSTRAINT `directus_files_uploaded_by_foreign` FOREIGN KEY (`uploaded_by`) REFERENCES `directus_users` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `directus_files`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `directus_files` WRITE;
/*!40000 ALTER TABLE `directus_files` DISABLE KEYS */;
/*!40000 ALTER TABLE `directus_files` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `directus_flows`
--

DROP TABLE IF EXISTS `directus_flows`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `directus_flows` (
  `id` char(36) NOT NULL,
  `name` varchar(255) NOT NULL,
  `icon` varchar(64) DEFAULT NULL,
  `color` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `status` varchar(255) NOT NULL DEFAULT 'active',
  `trigger` varchar(255) DEFAULT NULL,
  `accountability` varchar(255) DEFAULT 'all',
  `options` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`options`)),
  `operation` char(36) DEFAULT NULL,
  `date_created` timestamp NULL DEFAULT current_timestamp(),
  `user_created` char(36) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `directus_flows_operation_unique` (`operation`),
  KEY `directus_flows_user_created_foreign` (`user_created`),
  CONSTRAINT `directus_flows_user_created_foreign` FOREIGN KEY (`user_created`) REFERENCES `directus_users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `directus_flows`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `directus_flows` WRITE;
/*!40000 ALTER TABLE `directus_flows` DISABLE KEYS */;
INSERT INTO `directus_flows` VALUES
('0a1c6976-8693-465b-a34d-a8d602656d4c','app-mi-cuenta','manage_accounts','#686090','Acciones del cliente sobre SU cuenta: registro, datos, foto, teléfonos, direcciones y catálogo de municipios. Body: { tipo, accion?, id?, ...campos }.','active','webhook','all','{\"method\":\"POST\",\"async\":false,\"return\":\"$last\"}','cecf8290-6b76-4243-aca4-4495332656c8','2026-12-09 09:30:33','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('9b76d845-6a8d-44c6-a9f5-0a0efcfd0818','app-mis-envios','local_shipping','#686090','Portal de clientes: perfil y envíos del usuario de la sesión','active','webhook','all','{\"method\":\"GET\",\"async\":false,\"return\":\"$last\",\"cacheEnabled\":false}','82c1c252-aa11-499b-971b-026bde243b20','2026-12-09 03:26:21','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('b589a93d-d612-4468-9c24-138499b0b288','app-rastrear','local_shipping','#686090','Rastrea cualquier envío por número de guía; los datos privados solo se muestran al dueño','active','webhook','all','{\"method\":\"GET\",\"async\":false,\"return\":\"$last\",\"cacheEnabled\":false}','b0e8e3a8-c6c9-4584-be79-0184573c04dd','2026-12-09 03:26:22','58ce3994-5181-45f5-b56b-459fed84ed9b');
/*!40000 ALTER TABLE `directus_flows` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `directus_folders`
--

DROP TABLE IF EXISTS `directus_folders`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `directus_folders` (
  `id` char(36) NOT NULL,
  `name` varchar(255) NOT NULL,
  `parent` char(36) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `directus_folders_parent_foreign` (`parent`),
  CONSTRAINT `directus_folders_parent_foreign` FOREIGN KEY (`parent`) REFERENCES `directus_folders` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `directus_folders`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `directus_folders` WRITE;
/*!40000 ALTER TABLE `directus_folders` DISABLE KEYS */;
/*!40000 ALTER TABLE `directus_folders` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `directus_migrations`
--

DROP TABLE IF EXISTS `directus_migrations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `directus_migrations` (
  `version` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `timestamp` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`version`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `directus_migrations`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `directus_migrations` WRITE;
/*!40000 ALTER TABLE `directus_migrations` DISABLE KEYS */;
INSERT INTO `directus_migrations` VALUES
('20201028A','Remove Collection Foreign Keys','2026-11-13 22:41:50'),
('20201029A','Remove System Relations','2026-11-13 22:41:50'),
('20201029B','Remove System Collections','2026-11-13 22:41:50'),
('20201029C','Remove System Fields','2026-11-13 22:41:50'),
('20201105A','Add Cascade System Relations','2026-11-13 22:41:52'),
('20201105B','Change Webhook URL Type','2026-11-13 22:41:52'),
('20210225A','Add Relations Sort Field','2026-11-13 22:41:52'),
('20210304A','Remove Locked Fields','2026-11-13 22:41:52'),
('20210312A','Webhooks Collections Text','2026-11-13 22:41:52'),
('20210331A','Add Refresh Interval','2026-11-13 22:41:52'),
('20210415A','Make Filesize Nullable','2026-11-13 22:41:52'),
('20210416A','Add Collections Accountability','2026-11-13 22:41:52'),
('20210422A','Remove Files Interface','2026-11-13 22:41:52'),
('20210506A','Rename Interfaces','2026-11-13 22:41:52'),
('20210510A','Restructure Relations','2026-11-13 22:41:52'),
('20210518A','Add Foreign Key Constraints','2026-11-13 22:41:52'),
('20210519A','Add System Fk Triggers','2026-11-13 22:41:53'),
('20210521A','Add Collections Icon Color','2026-11-13 22:41:54'),
('20210525A','Add Insights','2026-11-13 22:41:54'),
('20210608A','Add Deep Clone Config','2026-11-13 22:41:54'),
('20210626A','Change Filesize Bigint','2026-11-13 22:41:54'),
('20210716A','Add Conditions to Fields','2026-11-13 22:41:54'),
('20210721A','Add Default Folder','2026-11-13 22:41:54'),
('20210802A','Replace Groups','2026-11-13 22:41:54'),
('20210803A','Add Required to Fields','2026-11-13 22:41:54'),
('20210805A','Update Groups','2026-11-13 22:41:54'),
('20210805B','Change Image Metadata Structure','2026-11-13 22:41:54'),
('20210811A','Add Geometry Config','2026-11-13 22:41:54'),
('20210831A','Remove Limit Column','2026-11-13 22:41:54'),
('20210903A','Add Auth Provider','2026-11-13 22:41:55'),
('20210907A','Webhooks Collections Not Null','2026-11-13 22:41:55'),
('20210910A','Move Module Setup','2026-11-13 22:41:55'),
('20210920A','Webhooks URL Not Null','2026-11-13 22:41:55'),
('20210924A','Add Collection Organization','2026-11-13 22:41:55'),
('20210927A','Replace Fields Group','2026-11-13 22:41:55'),
('20210927B','Replace M2M Interface','2026-11-13 22:41:55'),
('20210929A','Rename Login Action','2026-11-13 22:41:55'),
('20211007A','Update Presets','2026-11-13 22:41:55'),
('20211009A','Add Auth Data','2026-11-13 22:41:55'),
('20211016A','Add Webhook Headers','2026-11-13 22:41:55'),
('20211103A','Set Unique to User Token','2026-11-13 22:41:55'),
('20211103B','Update Special Geometry','2026-11-13 22:41:55'),
('20211104A','Remove Collections Listing','2026-11-13 22:41:55'),
('20211118A','Add Notifications','2026-11-13 22:41:56'),
('20211211A','Add Shares','2026-11-13 22:41:56'),
('20211230A','Add Project Descriptor','2026-11-13 22:41:56'),
('20220303A','Remove Default Project Color','2026-11-13 22:41:56'),
('20220308A','Add Bookmark Icon and Color','2026-11-13 22:41:56'),
('20220314A','Add Translation Strings','2026-11-13 22:41:56'),
('20220322A','Rename Field Typecast Flags','2026-11-13 22:41:56'),
('20220323A','Add Field Validation','2026-11-13 22:41:56'),
('20220325A','Fix Typecast Flags','2026-11-13 22:41:56'),
('20220325B','Add Default Language','2026-11-13 22:41:57'),
('20220402A','Remove Default Value Panel Icon','2026-11-13 22:41:57'),
('20220429A','Add Flows','2026-11-13 22:41:57'),
('20220429B','Add Color to Insights Icon','2026-11-13 22:41:57'),
('20220429C','Drop Non Null From IP of Activity','2026-11-13 22:41:57'),
('20220429D','Drop Non Null From Sender of Notifications','2026-11-13 22:41:57'),
('20220614A','Rename Hook Trigger to Event','2026-11-13 22:41:57'),
('20220801A','Update Notifications Timestamp Column','2026-11-13 22:41:57'),
('20220802A','Add Custom Aspect Ratios','2026-11-13 22:41:58'),
('20220826A','Add Origin to Accountability','2026-11-13 22:41:58'),
('20230401A','Update Material Icons','2026-11-13 22:41:58'),
('20230525A','Add Preview Settings','2026-11-13 22:41:58'),
('20230526A','Migrate Translation Strings','2026-11-13 22:41:58'),
('20230721A','Require Shares Fields','2026-11-13 22:41:58'),
('20230823A','Add Content Versioning','2026-11-13 22:41:59'),
('20230927A','Themes','2026-11-13 22:41:59'),
('20231009A','Update CSV Fields to Text','2026-11-13 22:41:59'),
('20231009B','Update Panel Options','2026-11-13 22:41:59'),
('20231010A','Add Extensions','2026-11-13 22:41:59'),
('20231215A','Add Focalpoints','2026-11-13 22:41:59'),
('20240122A','Add Report URL Fields','2026-11-13 22:41:59'),
('20240204A','Marketplace','2026-11-13 22:41:59'),
('20240305A','Change Useragent Type','2026-11-13 22:42:00'),
('20240311A','Deprecate Webhooks','2026-11-13 22:42:00'),
('20240422A','Public Registration','2026-11-13 22:42:00'),
('20240515A','Add Session Window','2026-11-13 22:42:00'),
('20240701A','Add Tus Data','2026-11-13 22:42:00'),
('20240716A','Update Files Date Fields','2026-11-13 22:42:00'),
('20240806A','Permissions Policies','2026-11-13 22:42:01'),
('20240817A','Update Icon Fields Length','2026-11-13 22:42:01'),
('20240909A','Separate Comments','2026-11-13 22:42:01'),
('20240909B','Consolidate Content Versioning','2026-11-13 22:42:01'),
('20240924A','Migrate Legacy Comments','2026-11-13 22:42:02'),
('20240924B','Populate Versioning Deltas','2026-11-13 22:42:02'),
('20250224A','Visual Editor','2026-11-13 22:42:02'),
('20250609A','License Banner','2026-11-13 22:42:02'),
('20250613A','Add Project ID','2026-11-13 22:42:02'),
('20250718A','Add Direction','2026-11-13 22:42:02'),
('20250813A','Add MCP','2026-11-13 22:42:02'),
('20251012A','Add Field Searchable','2026-11-13 22:42:02'),
('20251014A','Add Project Owner','2026-11-13 22:42:02'),
('20251028A','Add Retention Indexes','2026-11-13 22:42:02'),
('20251103A','Add AI Settings','2026-11-13 22:42:02'),
('20251224A','Remove Webhooks','2026-11-13 22:42:02'),
('20260110A','Add AI Provider Settings','2026-11-13 22:42:03'),
('20260113A','Add Revisions Index','2026-11-13 22:42:03'),
('20260128A','Add Collaborative Editing','2026-11-13 22:42:03'),
('20260204A','Add Deployment','2026-11-13 22:42:03'),
('20260211A','Add Deployment Webhooks','2026-11-13 22:42:04'),
('20260217A','Null Item Versions','2026-11-13 22:42:04'),
('20260312A','Add AI Translation Settings','2026-11-13 22:42:04'),
('20260507A','Add Licensing','2026-11-13 22:42:04'),
('20260512A','Add Autosave Revision Interval','2026-11-13 22:42:04'),
('20260512B','Add MCP Oauth','2026-11-13 22:42:06'),
('20260727A','Add Default Save Action','2026-11-13 22:42:06');
/*!40000 ALTER TABLE `directus_migrations` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `directus_notifications`
--

DROP TABLE IF EXISTS `directus_notifications`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `directus_notifications` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `timestamp` timestamp NULL DEFAULT current_timestamp(),
  `status` varchar(255) DEFAULT 'inbox',
  `recipient` char(36) NOT NULL,
  `sender` char(36) DEFAULT NULL,
  `subject` varchar(255) NOT NULL,
  `message` text DEFAULT NULL,
  `collection` varchar(64) DEFAULT NULL,
  `item` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `directus_notifications_recipient_foreign` (`recipient`),
  KEY `directus_notifications_sender_foreign` (`sender`),
  CONSTRAINT `directus_notifications_recipient_foreign` FOREIGN KEY (`recipient`) REFERENCES `directus_users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `directus_notifications_sender_foreign` FOREIGN KEY (`sender`) REFERENCES `directus_users` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `directus_notifications`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `directus_notifications` WRITE;
/*!40000 ALTER TABLE `directus_notifications` DISABLE KEYS */;
/*!40000 ALTER TABLE `directus_notifications` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `directus_oauth_clients`
--

DROP TABLE IF EXISTS `directus_oauth_clients`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `directus_oauth_clients` (
  `client_id` varchar(255) NOT NULL,
  `client_name` varchar(200) NOT NULL,
  `redirect_uris` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL CHECK (json_valid(`redirect_uris`)),
  `grant_types` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL CHECK (json_valid(`grant_types`)),
  `token_endpoint_auth_method` varchar(255) NOT NULL DEFAULT 'none',
  `client_secret_hash` varchar(64) DEFAULT NULL,
  `registration_type` varchar(10) NOT NULL DEFAULT 'dcr',
  `client_uri` text DEFAULT NULL,
  `logo_uri` text DEFAULT NULL,
  `tos_uri` text DEFAULT NULL,
  `policy_uri` text DEFAULT NULL,
  `metadata_fetched_at` timestamp NULL DEFAULT NULL,
  `metadata_expires_at` timestamp NULL DEFAULT NULL,
  `metadata_etag` varchar(255) DEFAULT NULL,
  `date_created` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`client_id`),
  KEY `directus_oauth_clients_date_created_index` (`date_created`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `directus_oauth_clients`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `directus_oauth_clients` WRITE;
/*!40000 ALTER TABLE `directus_oauth_clients` DISABLE KEYS */;
/*!40000 ALTER TABLE `directus_oauth_clients` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `directus_oauth_codes`
--

DROP TABLE IF EXISTS `directus_oauth_codes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `directus_oauth_codes` (
  `id` char(36) NOT NULL,
  `code_hash` varchar(64) NOT NULL,
  `client` varchar(255) NOT NULL,
  `user` char(36) NOT NULL,
  `redirect_uri` varchar(255) NOT NULL,
  `resource` varchar(255) NOT NULL,
  `code_challenge` varchar(128) NOT NULL,
  `code_challenge_method` varchar(10) NOT NULL,
  `scope` varchar(255) DEFAULT NULL,
  `expires_at` timestamp NOT NULL,
  `used_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `directus_oauth_codes_code_hash_unique` (`code_hash`),
  KEY `directus_oauth_codes_client_foreign` (`client`),
  KEY `directus_oauth_codes_user_foreign` (`user`),
  KEY `directus_oauth_codes_expires_at_index` (`expires_at`),
  KEY `directus_oauth_codes_used_at_index` (`used_at`),
  CONSTRAINT `directus_oauth_codes_client_foreign` FOREIGN KEY (`client`) REFERENCES `directus_oauth_clients` (`client_id`) ON DELETE CASCADE,
  CONSTRAINT `directus_oauth_codes_user_foreign` FOREIGN KEY (`user`) REFERENCES `directus_users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `directus_oauth_codes`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `directus_oauth_codes` WRITE;
/*!40000 ALTER TABLE `directus_oauth_codes` DISABLE KEYS */;
/*!40000 ALTER TABLE `directus_oauth_codes` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `directus_oauth_consents`
--

DROP TABLE IF EXISTS `directus_oauth_consents`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `directus_oauth_consents` (
  `id` char(36) NOT NULL,
  `user` char(36) NOT NULL,
  `client` varchar(255) NOT NULL,
  `redirect_uri` varchar(255) NOT NULL,
  `scope` varchar(255) DEFAULT NULL,
  `date_created` timestamp NOT NULL,
  `date_updated` timestamp NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `directus_oauth_consents_user_client_redirect_uri_unique` (`user`,`client`,`redirect_uri`),
  KEY `directus_oauth_consents_client_index` (`client`),
  CONSTRAINT `directus_oauth_consents_client_foreign` FOREIGN KEY (`client`) REFERENCES `directus_oauth_clients` (`client_id`) ON DELETE CASCADE,
  CONSTRAINT `directus_oauth_consents_user_foreign` FOREIGN KEY (`user`) REFERENCES `directus_users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `directus_oauth_consents`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `directus_oauth_consents` WRITE;
/*!40000 ALTER TABLE `directus_oauth_consents` DISABLE KEYS */;
/*!40000 ALTER TABLE `directus_oauth_consents` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `directus_oauth_tokens`
--

DROP TABLE IF EXISTS `directus_oauth_tokens`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `directus_oauth_tokens` (
  `id` char(36) NOT NULL,
  `client` varchar(255) NOT NULL,
  `user` char(36) NOT NULL,
  `session` varchar(64) NOT NULL,
  `previous_session` varchar(64) DEFAULT NULL,
  `resource` varchar(255) NOT NULL,
  `code_hash` varchar(64) NOT NULL,
  `scope` varchar(255) DEFAULT NULL,
  `expires_at` timestamp NOT NULL,
  `date_created` timestamp NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `directus_oauth_tokens_client_user_unique` (`client`,`user`),
  KEY `directus_oauth_tokens_user_foreign` (`user`),
  KEY `directus_oauth_tokens_session_index` (`session`),
  KEY `directus_oauth_tokens_previous_session_index` (`previous_session`),
  KEY `directus_oauth_tokens_code_hash_index` (`code_hash`),
  KEY `directus_oauth_tokens_expires_at_index` (`expires_at`),
  CONSTRAINT `directus_oauth_tokens_client_foreign` FOREIGN KEY (`client`) REFERENCES `directus_oauth_clients` (`client_id`) ON DELETE CASCADE,
  CONSTRAINT `directus_oauth_tokens_user_foreign` FOREIGN KEY (`user`) REFERENCES `directus_users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `directus_oauth_tokens`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `directus_oauth_tokens` WRITE;
/*!40000 ALTER TABLE `directus_oauth_tokens` DISABLE KEYS */;
/*!40000 ALTER TABLE `directus_oauth_tokens` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `directus_operations`
--

DROP TABLE IF EXISTS `directus_operations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `directus_operations` (
  `id` char(36) NOT NULL,
  `name` varchar(255) DEFAULT NULL,
  `key` varchar(255) NOT NULL,
  `type` varchar(255) NOT NULL,
  `position_x` int(11) NOT NULL,
  `position_y` int(11) NOT NULL,
  `options` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`options`)),
  `resolve` char(36) DEFAULT NULL,
  `reject` char(36) DEFAULT NULL,
  `flow` char(36) NOT NULL,
  `date_created` timestamp NULL DEFAULT current_timestamp(),
  `user_created` char(36) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `directus_operations_resolve_unique` (`resolve`),
  UNIQUE KEY `directus_operations_reject_unique` (`reject`),
  KEY `directus_operations_flow_foreign` (`flow`),
  KEY `directus_operations_user_created_foreign` (`user_created`),
  CONSTRAINT `directus_operations_flow_foreign` FOREIGN KEY (`flow`) REFERENCES `directus_flows` (`id`) ON DELETE CASCADE,
  CONSTRAINT `directus_operations_reject_foreign` FOREIGN KEY (`reject`) REFERENCES `directus_operations` (`id`),
  CONSTRAINT `directus_operations_resolve_foreign` FOREIGN KEY (`resolve`) REFERENCES `directus_operations` (`id`),
  CONSTRAINT `directus_operations_user_created_foreign` FOREIGN KEY (`user_created`) REFERENCES `directus_users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `directus_operations`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `directus_operations` WRITE;
/*!40000 ALTER TABLE `directus_operations` DISABLE KEYS */;
INSERT INTO `directus_operations` VALUES
('0c72c475-f2e0-4138-9304-cd720e0b9f61','Teléfonos del cliente','telefonos','item-read',91,1,'{\"collection\":\"telefonocliente\",\"permissions\":\"$full\",\"emitEvents\":false,\"query\":{\"filter\":{\"fkidcli\":{\"cliemail\":{\"_eq\":\"{{usuario[0].email}}\"}}},\"sort\":[\"idtelcli\"],\"limit\":-1,\"fields\":[\"idtelcli\",\"telefono\",\"tipo_telefono\"]}}','14030451-10c8-4d67-b003-b75fe920af6d',NULL,'9b76d845-6a8d-44c6-a9f5-0a0efcfd0818','2026-12-09 08:50:29','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('10020412-04f7-4c7e-af2c-8bc8d3e23590','OK: Actualizar cliente','r_cli_actualizar','exec',127,19,'{\"code\":\"module.exports = function (data) { const r = data[\\\"cli_actualizar\\\"]; if (Array.isArray(r) && r.length === 0) return { ok: false, error: \'No se encontró el registro en tu cuenta.\' }; return { ok: true, mensaje: data.validar.mensaje }; };\"}',NULL,NULL,'0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:34','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('1050f613-db61-46d7-9cd1-051df6eb9568','¿tel-crear?','c_tel_crear','condition',91,37,'{\"filter\":{\"validar\":{\"ruta\":{\"_eq\":\"tel-crear\"}}}}','249723aa-4e84-4f3b-8de0-c5d0f1c514af','edb7116b-df37-43ff-84fe-5af2ba1f5cd4','0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:34','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('12b836f0-2251-4537-bcb3-a927e02c815b','Usuario de la sesión','usuario','item-read',19,1,'{\"collection\":\"directus_users\",\"permissions\":\"$full\",\"emitEvents\":false,\"query\":{\"filter\":{\"id\":{\"_eq\":\"{{$accountability.user}}\"}},\"fields\":[\"email\"],\"limit\":1}}','dd13f91b-9ac9-474d-bc1f-216854461a54',NULL,'0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:35','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('14030451-10c8-4d67-b003-b75fe920af6d','Direcciones del cliente','direcciones','item-read',109,1,'{\"collection\":\"direccioncliente\",\"permissions\":\"$full\",\"emitEvents\":false,\"query\":{\"filter\":{\"fkcli\":{\"cliemail\":{\"_eq\":\"{{usuario[0].email}}\"}}},\"sort\":[\"iddircliente\"],\"limit\":-1,\"fields\":[\"iddircliente\",\"tipo_domicilio\",\"calle\",\"numex\",\"numint\",\"colonia\",\"codigopostal\",\"referencias\",\"fkmunicipio.idmunicipio\",\"fkmunicipio.munnombre\",\"fkmunicipio.fkestado.idestado\",\"fkmunicipio.fkestado.estadonombre\"]}}','f31960fe-a815-4b90-89ac-9c96ef217e19',NULL,'9b76d845-6a8d-44c6-a9f5-0a0efcfd0818','2026-12-09 08:50:29','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('19110e8b-876e-4e67-811e-5dc187a31df7','OK: Actualizar dirección (propia)','r_dir_actualizar','exec',127,109,'{\"code\":\"module.exports = function (data) { const r = data[\\\"dir_actualizar\\\"]; if (Array.isArray(r) && r.length === 0) return { ok: false, error: \'No se encontró el registro en tu cuenta.\' }; return { ok: true, mensaje: data.validar.mensaje }; };\"}',NULL,NULL,'0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:34','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('21a6905f-b1b4-4772-9286-1c49a00cb946','Error: Crear dirección','f_dir_crear','exec',145,91,'{\"code\":\"module.exports = function () { return { ok: false, error: \\\"No fue posible guardar la dirección. Revisa el municipio.\\\" }; };\"}',NULL,NULL,'0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:34','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('249723aa-4e84-4f3b-8de0-c5d0f1c514af','Crear teléfono','tel_crear','item-create',109,37,'{\"collection\":\"telefonocliente\",\"permissions\":\"$full\",\"emitEvents\":true,\"payload\":\"{{validar.datos}}\"}','2e4d9eef-6b89-4ec2-b790-433b1624c5f7','c35293ba-1b33-4c47-8117-a87215a45495','0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:34','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('26b03ac2-f879-4666-9944-be7997bdd3eb','Actualizar teléfono (propio)','tel_actualizar','item-update',109,55,'{\"collection\":\"telefonocliente\",\"permissions\":\"$full\",\"emitEvents\":true,\"payload\":\"{{validar.datos}}\",\"query\":{\"filter\":{\"idtelcli\":{\"_eq\":\"{{validar.id}}\"},\"fkidcli\":{\"cliemail\":{\"_eq\":\"{{usuario[0].email}}\"}}},\"limit\":1}}','a2dbef6e-b5a3-41a3-ac15-78ed832a06e5','83d7cb64-ece1-495d-987a-45aa3e068b14','0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:34','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('27b18d3f-2274-4b5a-80d8-28f146c64a1a','Historial del envío','historial','item-read',73,1,'{\"collection\":\"historialrastreo\",\"permissions\":\"$full\",\"emitEvents\":false,\"query\":{\"filter\":{\"fkenvio\":{\"numeroguia\":{\"_eq\":\"{{$trigger.query.guia}}\"}}},\"sort\":[\"fechaevento\",\"idhistorial\"],\"limit\":-1,\"fields\":[\"idhistorial\",\"estado\",\"ubicacion\",\"comentarios\",\"fechaevento\",\"fksucursal.nombresucursal\"]}}','eb9eb44e-2f2a-4ff5-8cbd-3cb6d5cf67e4',NULL,'b589a93d-d612-4468-9c24-138499b0b288','2026-12-09 03:26:22','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('2caf7453-235d-4928-8b2f-fb3508048e99','Estados','estados','item-read',109,163,'{\"collection\":\"estados\",\"permissions\":\"$full\",\"emitEvents\":false,\"query\":{\"filter\":{\"activo\":{\"_eq\":true}},\"fields\":[\"idestado\",\"estadonombre\"],\"sort\":[\"estadonombre\"],\"limit\":-1}}','c6a2215a-7ccc-45a1-868a-b8fb8cc34f2d',NULL,'0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:33','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('2e4d9eef-6b89-4ec2-b790-433b1624c5f7','OK: Crear teléfono','r_tel_crear','exec',127,37,'{\"code\":\"module.exports = function (data) { const r = data[\\\"tel_crear\\\"]; if (Array.isArray(r) && r.length === 0) return { ok: false, error: \'No se encontró el registro en tu cuenta.\' }; return { ok: true, mensaje: data.validar.mensaje }; };\"}',NULL,NULL,'0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:34','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('3a1ccced-4b9a-4c28-a326-29c771835149','¿cli-actualizar?','c_cli_actualizar','condition',91,19,'{\"filter\":{\"validar\":{\"ruta\":{\"_eq\":\"cli-actualizar\"}}}}','dc98c046-b2c9-480f-8662-428e612a179a','1050f613-db61-46d7-9cd1-051df6eb9568','0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:35','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('3fa27b68-0f08-484d-84bd-6d26d40ddfa1','OK: Eliminar dirección (propia)','r_dir_eliminar','exec',127,127,'{\"code\":\"module.exports = function (data) { const r = data[\\\"dir_eliminar\\\"]; if (Array.isArray(r) && r.length === 0) return { ok: false, error: \'No se encontró el registro en tu cuenta.\' }; return { ok: true, mensaje: data.validar.mensaje }; };\"}',NULL,NULL,'0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:34','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('437fcb79-2465-4af9-ae64-857946d69e9b','Error: Actualizar dirección (propia)','f_dir_actualizar','exec',145,109,'{\"code\":\"module.exports = function () { return { ok: false, error: \\\"No fue posible actualizar la dirección.\\\" }; };\"}',NULL,NULL,'0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:34','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('4b8e13db-888e-46d0-b90b-89331451c2e2','¿Catálogo?','c_catalogo','condition',91,163,'{\"filter\":{\"validar\":{\"ruta\":{\"_eq\":\"catalogo\"}}}}','2caf7453-235d-4928-8b2f-fb3508048e99','723654bf-eea4-4763-9539-78315fc4ed12','0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:34','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('5049d74c-7143-4996-b31e-7802852782ee','Formato de guía','formato','condition',37,19,'{\"filter\":{\"$trigger\":{\"query\":{\"guia\":{\"_regex\":\"^[A-Z0-9-]{1,10}$\"}}}}}','676a9a91-69e4-46f8-8122-8a36ca54f061',NULL,'b589a93d-d612-4468-9c24-138499b0b288','2026-12-09 03:43:59','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('52d913de-d3eb-4ac6-a783-f3900820fc15','Error: Eliminar dirección (propia)','f_dir_eliminar','exec',145,127,'{\"code\":\"module.exports = function () { return { ok: false, error: \\\"No se puede eliminar: la dirección está usada en algún envío.\\\" }; };\"}',NULL,NULL,'0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:34','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('55fe03c6-468f-48bb-a65b-21597474f178','Eliminar dirección (propia)','dir_eliminar','item-delete',109,127,'{\"collection\":\"direccioncliente\",\"permissions\":\"$full\",\"emitEvents\":true,\"query\":{\"filter\":{\"iddircliente\":{\"_eq\":\"{{validar.id}}\"},\"fkcli\":{\"cliemail\":{\"_eq\":\"{{usuario[0].email}}\"}}},\"limit\":1}}','3fa27b68-0f08-484d-84bd-6d26d40ddfa1','52d913de-d3eb-4ac6-a783-f3900820fc15','0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:34','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('61da8e4e-7f10-4f8e-866c-850a04df9449','¿cli-crear?','c_cli_crear','condition',91,1,'{\"filter\":{\"validar\":{\"ruta\":{\"_eq\":\"cli-crear\"}}}}','8a1ceab9-a4d1-4119-84a0-760df4fd2f42','3a1ccced-4b9a-4c28-a326-29c771835149','0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:35','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('6252e820-5b62-4b7a-bee1-e6f66bcb3e3e','Actualizar dirección (propia)','dir_actualizar','item-update',109,109,'{\"collection\":\"direccioncliente\",\"permissions\":\"$full\",\"emitEvents\":true,\"payload\":\"{{validar.datos}}\",\"query\":{\"filter\":{\"iddircliente\":{\"_eq\":\"{{validar.id}}\"},\"fkcli\":{\"cliemail\":{\"_eq\":\"{{usuario[0].email}}\"}}},\"limit\":1}}','19110e8b-876e-4e67-811e-5dc187a31df7','437fcb79-2465-4af9-ae64-857946d69e9b','0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:34','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('676a9a91-69e4-46f8-8122-8a36ca54f061','Envío por guía','envio','item-read',55,1,'{\"collection\":\"envios\",\"permissions\":\"$full\",\"emitEvents\":false,\"query\":{\"filter\":{\"numeroguia\":{\"_eq\":\"{{$trigger.query.guia}}\"}},\"limit\":1,\"fields\":[\"idenvio\",\"numeroguia\",\"estado_actual\",\"categoria_paquete\",\"tipo_cuidado\",\"fechadeenvio\",\"fechadeentrega\",\"fkcliente.cliemail\",\"paquetes.idpaquete\",\"paquetes.codigobarras\",\"paquetes.largocm\",\"paquetes.anchocm\",\"paquetes.altocm\",\"paquetes.pesokg\",\"paquetes.descripcion\"]}}','27b18d3f-2274-4b5a-80d8-28f146c64a1a',NULL,'b589a93d-d612-4468-9c24-138499b0b288','2026-12-09 03:26:22','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('6d1390ad-ecb0-45ad-b00f-c42463db6ad4','Crear dirección','dir_crear','item-create',109,91,'{\"collection\":\"direccioncliente\",\"permissions\":\"$full\",\"emitEvents\":true,\"payload\":\"{{validar.datos}}\"}','c2e797b8-36d3-4538-9831-15d1af3d3bda','21a6905f-b1b4-4772-9286-1c49a00cb946','0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:34','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('723654bf-eea4-4763-9539-78315fc4ed12','Ruta desconocida','r_desconocida','exec',91,181,'{\"code\":\"module.exports = function () { return { ok: false, error: \\\"Acción no reconocida.\\\" }; };\"}',NULL,NULL,'0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:33','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('755baa9d-f2e3-4906-a940-f29bb1273138','Cliente por correo','cliente','item-read',55,1,'{\"collection\":\"clientes\",\"permissions\":\"$full\",\"emitEvents\":false,\"query\":{\"filter\":{\"cliemail\":{\"_eq\":\"{{usuario[0].email}}\"}},\"fields\":[\"idcliente\",\"clinombre\",\"cliapepat\",\"cliapemat\",\"cliemail\",\"clirfc\",\"clicurp\",\"activo\",\"fecha\",\"foto\"],\"limit\":1}}','cc196001-73da-4755-a4a0-9ef9862126a1',NULL,'9b76d845-6a8d-44c6-a9f5-0a0efcfd0818','2026-12-09 03:26:22','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('7947e50a-5bd0-4890-8037-7b0296aa901a','¿dir-actualizar?','c_dir_actualizar','condition',91,109,'{\"filter\":{\"validar\":{\"ruta\":{\"_eq\":\"dir-actualizar\"}}}}','6252e820-5b62-4b7a-bee1-e6f66bcb3e3e','ac450729-cba1-4ed4-a3b9-e31237e208f3','0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:34','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('8133b563-861e-45b1-9510-e76b33abcae0','Error: Actualizar cliente','f_cli_actualizar','exec',145,19,'{\"code\":\"module.exports = function () { return { ok: false, error: \\\"No fue posible guardar: ese RFC o esa CURP ya pertenecen a otro cliente.\\\" }; };\"}',NULL,NULL,'0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:35','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('82c1c252-aa11-499b-971b-026bde243b20','Exigir sesión','sesion','condition',19,1,'{\"filter\":{\"$accountability\":{\"user\":{\"_nnull\":true}}}}','fc8c2bd7-bca5-44a6-8d40-7be0b000ff69',NULL,'9b76d845-6a8d-44c6-a9f5-0a0efcfd0818','2026-12-09 03:26:22','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('83d7cb64-ece1-495d-987a-45aa3e068b14','Error: Actualizar teléfono (propio)','f_tel_actualizar','exec',145,55,'{\"code\":\"module.exports = function () { return { ok: false, error: \\\"No fue posible actualizar el teléfono.\\\" }; };\"}',NULL,NULL,'0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:34','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('862bca5f-38d1-48fd-be78-3483712a11ef','¿Datos válidos?','condicion','condition',73,1,'{\"filter\":{\"validar\":{\"ok\":{\"_eq\":true}}}}','61da8e4e-7f10-4f8e-866c-850a04df9449','d2d0c209-776f-4e53-9bf3-d896046c9fa4','0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:35','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('877f2742-e679-4893-be7e-2af0dfafe857','OK: Eliminar teléfono (propio)','r_tel_eliminar','exec',127,73,'{\"code\":\"module.exports = function (data) { const r = data[\\\"tel_eliminar\\\"]; if (Array.isArray(r) && r.length === 0) return { ok: false, error: \'No se encontró el registro en tu cuenta.\' }; return { ok: true, mensaje: data.validar.mensaje }; };\"}',NULL,NULL,'0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:34','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('8a1ceab9-a4d1-4119-84a0-760df4fd2f42','Crear cliente','cli_crear','item-create',109,1,'{\"collection\":\"clientes\",\"permissions\":\"$full\",\"emitEvents\":true,\"payload\":\"{{validar.datos}}\"}','b1faa537-4460-47f0-ac88-bf0c213bbfe2','d41596c5-c021-4b93-b824-185b41ceda2d','0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:35','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('a2dbef6e-b5a3-41a3-ac15-78ed832a06e5','OK: Actualizar teléfono (propio)','r_tel_actualizar','exec',127,55,'{\"code\":\"module.exports = function (data) { const r = data[\\\"tel_actualizar\\\"]; if (Array.isArray(r) && r.length === 0) return { ok: false, error: \'No se encontró el registro en tu cuenta.\' }; return { ok: true, mensaje: data.validar.mensaje }; };\"}',NULL,NULL,'0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:34','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('ac450729-cba1-4ed4-a3b9-e31237e208f3','¿dir-eliminar?','c_dir_eliminar','condition',91,127,'{\"filter\":{\"validar\":{\"ruta\":{\"_eq\":\"dir-eliminar\"}}}}','55fe03c6-468f-48bb-a65b-21597474f178','4b8e13db-888e-46d0-b90b-89331451c2e2','0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:34','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('af70821e-6534-4f7f-8722-a7205bf9e29b','¿tel-eliminar?','c_tel_eliminar','condition',91,73,'{\"filter\":{\"validar\":{\"ruta\":{\"_eq\":\"tel-eliminar\"}}}}','cba49479-61ec-4733-95a2-4ecb5ad280fd','b21fa965-fb6b-42f8-9e7c-88656b6d4676','0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:34','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('b0e8e3a8-c6c9-4584-be79-0184573c04dd','Exigir sesión','sesion','condition',19,1,'{\"filter\":{\"$accountability\":{\"user\":{\"_nnull\":true}}}}','bd3e5999-46a8-4b79-80b5-cf7c512d350c',NULL,'b589a93d-d612-4468-9c24-138499b0b288','2026-12-09 03:26:22','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('b1faa537-4460-47f0-ac88-bf0c213bbfe2','OK: Crear cliente','r_cli_crear','exec',127,1,'{\"code\":\"module.exports = function (data) { const r = data[\\\"cli_crear\\\"]; if (Array.isArray(r) && r.length === 0) return { ok: false, error: \'No se encontró el registro en tu cuenta.\' }; return { ok: true, mensaje: data.validar.mensaje }; };\"}',NULL,NULL,'0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:35','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('b21fa965-fb6b-42f8-9e7c-88656b6d4676','¿dir-crear?','c_dir_crear','condition',91,91,'{\"filter\":{\"validar\":{\"ruta\":{\"_eq\":\"dir-crear\"}}}}','6d1390ad-ecb0-45ad-b00f-c42463db6ad4','7947e50a-5bd0-4890-8037-7b0296aa901a','0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:34','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('bcc7f7c9-0659-4d0b-844a-9fdaa5d2778e','Error: Eliminar teléfono (propio)','f_tel_eliminar','exec',145,73,'{\"code\":\"module.exports = function () { return { ok: false, error: \\\"No fue posible eliminar el teléfono.\\\" }; };\"}',NULL,NULL,'0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:34','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('bd3e5999-46a8-4b79-80b5-cf7c512d350c','Usuario de la sesión','usuario','item-read',37,1,'{\"collection\":\"directus_users\",\"permissions\":\"$full\",\"emitEvents\":false,\"query\":{\"filter\":{\"id\":{\"_eq\":\"{{$accountability.user}}\"}},\"fields\":[\"email\",\"first_name\"],\"limit\":1}}','5049d74c-7143-4996-b31e-7802852782ee',NULL,'b589a93d-d612-4468-9c24-138499b0b288','2026-12-09 03:26:22','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('c2e797b8-36d3-4538-9831-15d1af3d3bda','OK: Crear dirección','r_dir_crear','exec',127,91,'{\"code\":\"module.exports = function (data) { const r = data[\\\"dir_crear\\\"]; if (Array.isArray(r) && r.length === 0) return { ok: false, error: \'No se encontró el registro en tu cuenta.\' }; return { ok: true, mensaje: data.validar.mensaje }; };\"}',NULL,NULL,'0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:34','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('c35293ba-1b33-4c47-8117-a87215a45495','Error: Crear teléfono','f_tel_crear','exec',145,37,'{\"code\":\"module.exports = function () { return { ok: false, error: \\\"No fue posible guardar el teléfono.\\\" }; };\"}',NULL,NULL,'0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:34','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('c6a2215a-7ccc-45a1-868a-b8fb8cc34f2d','Municipios','municipios','item-read',127,163,'{\"collection\":\"municipios\",\"permissions\":\"$full\",\"emitEvents\":false,\"query\":{\"filter\":{\"activo\":{\"_eq\":true}},\"fields\":[\"idmunicipio\",\"munnombre\",\"fkestado\"],\"sort\":[\"munnombre\"],\"limit\":-1}}','d55ac1f3-6ffa-4648-9ff9-db6c820d3560',NULL,'0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:33','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('cba49479-61ec-4733-95a2-4ecb5ad280fd','Eliminar teléfono (propio)','tel_eliminar','item-delete',109,73,'{\"collection\":\"telefonocliente\",\"permissions\":\"$full\",\"emitEvents\":true,\"query\":{\"filter\":{\"idtelcli\":{\"_eq\":\"{{validar.id}}\"},\"fkidcli\":{\"cliemail\":{\"_eq\":\"{{usuario[0].email}}\"}}},\"limit\":1}}','877f2742-e679-4893-be7e-2af0dfafe857','bcc7f7c9-0659-4d0b-844a-9fdaa5d2778e','0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:34','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('cc196001-73da-4755-a4a0-9ef9862126a1','Envíos del cliente','envios','item-read',73,1,'{\"collection\":\"envios\",\"permissions\":\"$full\",\"emitEvents\":false,\"query\":{\"filter\":{\"fkcliente\":{\"cliemail\":{\"_eq\":\"{{usuario[0].email}}\"}}},\"sort\":[\"-fechadeenvio\"],\"limit\":-1,\"fields\":[\"idenvio\",\"numeroguia\",\"estado_actual\",\"categoria_paquete\",\"fechadeenvio\",\"fechadeentrega\",\"paquetes.idpaquete\"]}}','0c72c475-f2e0-4138-9304-cd720e0b9f61',NULL,'9b76d845-6a8d-44c6-a9f5-0a0efcfd0818','2026-12-09 03:26:22','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('cecf8290-6b76-4243-aca4-4495332656c8','Exigir sesión','sesion','condition',1,1,'{\"filter\":{\"$accountability\":{\"user\":{\"_nnull\":true}}}}','12b836f0-2251-4537-bcb3-a927e02c815b',NULL,'0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:35','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('d2d0c209-776f-4e53-9bf3-d896046c9fa4','Datos inválidos','error_validar','exec',73,19,'{\"code\":\"module.exports = function (data) { return { ok: false, error: data.validar.error }; };\"}',NULL,NULL,'0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:35','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('d41596c5-c021-4b93-b824-185b41ceda2d','Error: Crear cliente','f_cli_crear','exec',145,1,'{\"code\":\"module.exports = function () { return { ok: false, error: \\\"Ese RFC o esa CURP ya están registrados con otro cliente.\\\" }; };\"}',NULL,NULL,'0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:35','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('d55ac1f3-6ffa-4648-9ff9-db6c820d3560','Respuesta catálogo','r_catalogo','exec',145,163,'{\"code\":\"module.exports = function (data) { return { ok: true, estados: data.estados || [], municipios: data.municipios || [] }; };\"}',NULL,NULL,'0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:33','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('dc98c046-b2c9-480f-8662-428e612a179a','Actualizar cliente','cli_actualizar','item-update',109,19,'{\"collection\":\"clientes\",\"permissions\":\"$full\",\"emitEvents\":true,\"payload\":\"{{validar.datos}}\",\"query\":{\"filter\":{\"cliemail\":{\"_eq\":\"{{usuario[0].email}}\"}},\"limit\":1}}','10020412-04f7-4c7e-af2c-8bc8d3e23590','8133b563-861e-45b1-9510-e76b33abcae0','0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:35','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('dd13f91b-9ac9-474d-bc1f-216854461a54','Cliente de la sesión','cliente','item-read',37,1,'{\"collection\":\"clientes\",\"permissions\":\"$full\",\"emitEvents\":false,\"query\":{\"filter\":{\"cliemail\":{\"_eq\":\"{{usuario[0].email}}\"}},\"fields\":[\"idcliente\"],\"limit\":1}}','f5c763e0-bf09-464c-b578-50a1b9448e77',NULL,'0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:35','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('eb9eb44e-2f2a-4ff5-8cbd-3cb6d5cf67e4','Respuesta','respuesta','exec',91,1,'{\"code\":\"module.exports = function (data) {\\n  const usuario = (data.usuario || [])[0] || {};\\n  const envio = (data.envio || [])[0] || null;\\n  if (!envio) return { envio: null, propio: false, historial: [] };\\n  const dueno = envio.fkcliente && envio.fkcliente.cliemail ? String(envio.fkcliente.cliemail).toLowerCase() : \\\"\\\";\\n  const propio = !!usuario.email && dueno === String(usuario.email).toLowerCase();\\n  delete envio.fkcliente;\\n  if (!propio) {\\n    envio.paquetes = (envio.paquetes || []).map(function (p) {\\n      return Object.assign({}, p, { codigobarras: null, descripcion: null });\\n    });\\n  }\\n  return { envio: envio, propio: propio, historial: data.historial || [] };\\n};\"}',NULL,NULL,'b589a93d-d612-4468-9c24-138499b0b288','2026-12-09 03:26:22','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('edb7116b-df37-43ff-84fe-5af2ba1f5cd4','¿tel-actualizar?','c_tel_actualizar','condition',91,55,'{\"filter\":{\"validar\":{\"ruta\":{\"_eq\":\"tel-actualizar\"}}}}','26b03ac2-f879-4666-9944-be7997bdd3eb','af70821e-6534-4f7f-8722-a7205bf9e29b','0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:34','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('f31960fe-a815-4b90-89ac-9c96ef217e19','Respuesta','respuesta','exec',127,1,'{\"code\":\"module.exports = function (data) {\\n  const usuario = (data.usuario || [])[0] || {};\\n  return {\\n    admin: data.$accountability && data.$accountability.admin === true,\\n    nombre: usuario.first_name || null,\\n    usuario: {\\n      first_name: usuario.first_name || null,\\n      last_name: usuario.last_name || null,\\n      email: usuario.email || null,\\n      last_access: usuario.last_access || null\\n    },\\n    cliente: (data.cliente || [])[0] || null,\\n    telefonos: data.telefonos || [],\\n    direcciones: data.direcciones || [],\\n    envios: data.envios || []\\n  };\\n};\"}',NULL,NULL,'9b76d845-6a8d-44c6-a9f5-0a0efcfd0818','2026-12-09 03:26:22','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('f5c763e0-bf09-464c-b578-50a1b9448e77','Validar y elegir ruta','validar','exec',55,1,'{\"code\":\"module.exports = function (data) {\\n  const b = (data.$trigger && data.$trigger.body) || {};\\n  const usuario = (data.usuario || [])[0] || {};\\n  const cliente = (data.cliente || [])[0] || null;\\n  const texto = function (v) { return typeof v === \'string\' ? v.trim().replace(/ +/g, \' \') : \'\'; };\\n  const error = function (m) { return { ok: false, error: m }; };\\n  const SLASH = String.fromCharCode(47);\\n  const tipo = b.tipo;\\n\\n  if (tipo === \'municipios\') return { ok: true, ruta: \'catalogo\' };\\n  if (!usuario.email) return error(\'No se encontró el correo de tu cuenta.\');\\n\\n  // Nombre, apellidos, CURP y RFC (registro nuevo o edición).\\n  const personales = function () {\\n    const nombre = texto(b.clinombre), apepat = texto(b.cliapepat), apemat = texto(b.cliapemat);\\n    const rfc = texto(b.clirfc).toUpperCase(), curp = texto(b.clicurp).toUpperCase();\\n    if (!nombre || nombre.length > 100) return error(\'Escribe tu nombre (máximo 100 caracteres).\');\\n    if (!apepat || apepat.length > 50) return error(\'Escribe tu apellido paterno (máximo 50 caracteres).\');\\n    if (!apemat || apemat.length > 50) return error(\'Escribe tu apellido materno (máximo 50 caracteres).\');\\n    if (!/^[A-Z][AEIOUX][A-Z]{2}[0-9]{6}[HM][A-Z]{5}[A-Z0-9][0-9]$/.test(curp)) return error(\'La CURP no tiene un formato válido (18 caracteres).\');\\n    if (rfc && !/^[A-ZÑ&]{3,4}[0-9]{6}[A-Z0-9]{3}$/.test(rfc)) return error(\'El RFC no tiene un formato válido (12 o 13 caracteres).\');\\n    return { ok: true, datos: { clinombre: nombre, cliapepat: apepat, cliapemat: apemat, clirfc: rfc || null, clicurp: curp } };\\n  };\\n\\n  if (tipo === \'registro\') {\\n    if (cliente) return error(\'Tu cuenta ya tiene un registro de cliente.\');\\n    const p = personales(); if (!p.ok) return p;\\n    p.datos.cliemail = usuario.email; p.datos.activo = true;\\n    return { ok: true, ruta: \'cli-crear\', datos: p.datos, mensaje: \'Registro completado.\' };\\n  }\\n\\n  if (!cliente) return error(\'Primero completa tu registro de cliente.\');\\n\\n  if (tipo === \'datos\') {\\n    const p = personales(); if (!p.ok) return p;\\n    return { ok: true, ruta: \'cli-actualizar\', datos: p.datos, mensaje: \'Datos actualizados.\' };\\n  }\\n\\n  if (tipo === \'foto\') {\\n    const foto = b.foto === undefined ? null : b.foto;\\n    if (foto !== null) {\\n      const PREFIJOS = [\'jpeg\', \'png\', \'webp\'].map(function (f) { return \'data:image\' + SLASH + f + \';base64,\'; });\\n      const prefijo = typeof foto === \'string\' ? PREFIJOS.find(function (p) { return foto.indexOf(p) === 0; }) : undefined;\\n      const resto = prefijo ? foto.slice(prefijo.length).split(SLASH).join(\'\') : \'\';\\n      if (!prefijo || !resto || !/^[A-Za-z0-9+=]+$/.test(resto)) return error(\'La foto no tiene un formato válido.\');\\n      if (foto.length > 60000) return error(\'La foto es demasiado grande.\');\\n    }\\n    return { ok: true, ruta: \'cli-actualizar\', datos: { foto: foto }, mensaje: foto ? \'Foto actualizada.\' : \'Foto eliminada.\' };\\n  }\\n\\n  if (tipo !== \'telefono\' && tipo !== \'direccion\') return error(\'Acción no reconocida.\');\\n  const pref = tipo === \'telefono\' ? \'tel\' : \'dir\';\\n  const nombreTipo = tipo === \'telefono\' ? \'Teléfono\' : \'Domicilio\';\\n  const accion = b.accion === \'eliminar\' ? \'eliminar\' : (b.id ? \'actualizar\' : \'crear\');\\n  const id = Number(b.id) || null;\\n  if (accion !== \'crear\' && !id) return error(\'Falta el registro a modificar.\');\\n  if (accion === \'eliminar\') return { ok: true, ruta: pref + \'-eliminar\', id: id, mensaje: nombreTipo + \' eliminado.\' };\\n\\n  let datos;\\n  if (tipo === \'telefono\') {\\n    const TIPOS = [\\\"Móvil\\\",\\\"WhatsApp\\\",\\\"Personal\\\",\\\"Casa\\\",\\\"Oficina\\\",\\\"Trabajo\\\",\\\"Emergencia\\\",\\\"Otro\\\"];\\n    const telefono = texto(b.telefono).replace(/[^0-9]/g, \'\');\\n    if (telefono.length !== 10) return error(\'El teléfono debe tener 10 dígitos.\');\\n    if (TIPOS.indexOf(b.tipo_telefono) < 0) return error(\'Elige un tipo de teléfono válido.\');\\n    datos = { telefono: telefono, tipo_telefono: b.tipo_telefono };\\n    if (accion === \'crear\') datos.fkidcli = cliente.idcliente;\\n  } else {\\n    const TIPOS = [\\\"Casa\\\",\\\"Departamento\\\",\\\"Casa de Descanso\\\",\\\"Oficina\\\",\\\"Trabajo\\\",\\\"Local Comercial\\\",\\\"Bodega\\\",\\\"Fiscal\\\",\\\"Otro\\\"];\\n    if (TIPOS.indexOf(b.tipo_domicilio) < 0) return error(\'Elige un tipo de domicilio válido.\');\\n    const calle = texto(b.calle), numex = texto(b.numex), numint = texto(b.numint), colonia = texto(b.colonia);\\n    const cp = texto(b.codigopostal), referencias = texto(b.referencias), municipio = Number(b.fkmunicipio);\\n    if (!calle || calle.length > 150) return error(\'Escribe la calle (máximo 150 caracteres).\');\\n    if (!numex || numex.length > 20) return error(\'Escribe el número exterior.\');\\n    if (numint.length > 20) return error(\'El número interior es demasiado largo.\');\\n    if (!colonia || colonia.length > 150) return error(\'Escribe la colonia.\');\\n    if (!/^[0-9]{5}$/.test(cp)) return error(\'El código postal debe tener 5 dígitos.\');\\n    if (!municipio) return error(\'Elige el estado y el municipio.\');\\n    if (!referencias || referencias.length > 500) return error(\'Escribe una referencia para encontrar el domicilio.\');\\n    datos = { tipo_domicilio: b.tipo_domicilio, calle: calle, numex: numex, numint: numint || null, colonia: colonia, codigopostal: cp, fkmunicipio: municipio, referencias: referencias };\\n    if (accion === \'crear\') datos.fkcli = cliente.idcliente;\\n  }\\n  return { ok: true, ruta: pref + \'-\' + accion, id: id, datos: datos, mensaje: nombreTipo + (accion === \'crear\' ? \' agregado.\' : \' actualizado.\') };\\n};\"}','862bca5f-38d1-48fd-be78-3483712a11ef',NULL,'0a1c6976-8693-465b-a34d-a8d602656d4c','2026-12-09 09:30:35','58ce3994-5181-45f5-b56b-459fed84ed9b'),
('fc8c2bd7-bca5-44a6-8d40-7be0b000ff69','Usuario de la sesión','usuario','item-read',37,1,'{\"collection\":\"directus_users\",\"permissions\":\"$full\",\"emitEvents\":false,\"query\":{\"filter\":{\"id\":{\"_eq\":\"{{$accountability.user}}\"}},\"fields\":[\"email\",\"first_name\",\"last_name\",\"last_access\"],\"limit\":1}}','755baa9d-f2e3-4906-a940-f29bb1273138',NULL,'9b76d845-6a8d-44c6-a9f5-0a0efcfd0818','2026-12-09 03:26:22','58ce3994-5181-45f5-b56b-459fed84ed9b');
/*!40000 ALTER TABLE `directus_operations` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `directus_panels`
--

DROP TABLE IF EXISTS `directus_panels`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `directus_panels` (
  `id` char(36) NOT NULL,
  `dashboard` char(36) NOT NULL,
  `name` varchar(255) DEFAULT NULL,
  `icon` varchar(64) DEFAULT NULL,
  `color` varchar(10) DEFAULT NULL,
  `show_header` tinyint(1) NOT NULL DEFAULT 0,
  `note` text DEFAULT NULL,
  `type` varchar(255) NOT NULL,
  `position_x` int(11) NOT NULL,
  `position_y` int(11) NOT NULL,
  `width` int(11) NOT NULL,
  `height` int(11) NOT NULL,
  `options` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`options`)),
  `date_created` timestamp NULL DEFAULT current_timestamp(),
  `user_created` char(36) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `directus_panels_dashboard_foreign` (`dashboard`),
  KEY `directus_panels_user_created_foreign` (`user_created`),
  CONSTRAINT `directus_panels_dashboard_foreign` FOREIGN KEY (`dashboard`) REFERENCES `directus_dashboards` (`id`) ON DELETE CASCADE,
  CONSTRAINT `directus_panels_user_created_foreign` FOREIGN KEY (`user_created`) REFERENCES `directus_users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `directus_panels`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `directus_panels` WRITE;
/*!40000 ALTER TABLE `directus_panels` DISABLE KEYS */;
/*!40000 ALTER TABLE `directus_panels` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `directus_permissions`
--

DROP TABLE IF EXISTS `directus_permissions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `directus_permissions` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `collection` varchar(64) NOT NULL,
  `action` varchar(10) NOT NULL,
  `permissions` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`permissions`)),
  `validation` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`validation`)),
  `presets` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`presets`)),
  `fields` text DEFAULT NULL,
  `policy` char(36) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `directus_permissions_collection_foreign` (`collection`),
  KEY `directus_permissions_policy_foreign` (`policy`),
  CONSTRAINT `directus_permissions_policy_foreign` FOREIGN KEY (`policy`) REFERENCES `directus_policies` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=63 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `directus_permissions`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `directus_permissions` WRITE;
/*!40000 ALTER TABLE `directus_permissions` DISABLE KEYS */;
/*!40000 ALTER TABLE `directus_permissions` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `directus_policies`
--

DROP TABLE IF EXISTS `directus_policies`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `directus_policies` (
  `id` char(36) NOT NULL,
  `name` varchar(100) NOT NULL,
  `icon` varchar(64) NOT NULL DEFAULT 'badge',
  `description` text DEFAULT NULL,
  `ip_access` text DEFAULT NULL,
  `enforce_tfa` tinyint(1) NOT NULL DEFAULT 0,
  `admin_access` tinyint(1) NOT NULL DEFAULT 0,
  `app_access` tinyint(1) NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `directus_policies`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `directus_policies` WRITE;
/*!40000 ALTER TABLE `directus_policies` DISABLE KEYS */;
INSERT INTO `directus_policies` VALUES
('19f80a2f-a4dd-428c-8978-ae9e67f60e2e','Cliente','local_shipping','Solo sus propios env�os (por correo)',NULL,0,0,0),
('abf8a154-5b1c-4a46-ac9c-7300570f4f17','$t:public_label','public','$t:public_description',NULL,0,0,0),
('cee66e22-2072-439d-ae28-fb0602041cbf','Administrator','verified','$t:admin_description',NULL,0,1,1);
/*!40000 ALTER TABLE `directus_policies` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `directus_presets`
--

DROP TABLE IF EXISTS `directus_presets`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `directus_presets` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `bookmark` varchar(255) DEFAULT NULL,
  `user` char(36) DEFAULT NULL,
  `role` char(36) DEFAULT NULL,
  `collection` varchar(64) DEFAULT NULL,
  `search` varchar(100) DEFAULT NULL,
  `layout` varchar(100) DEFAULT 'tabular',
  `layout_query` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`layout_query`)),
  `layout_options` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`layout_options`)),
  `refresh_interval` int(11) DEFAULT NULL,
  `filter` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`filter`)),
  `icon` varchar(64) DEFAULT 'bookmark',
  `color` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `directus_presets_collection_foreign` (`collection`),
  KEY `directus_presets_user_foreign` (`user`),
  KEY `directus_presets_role_foreign` (`role`),
  CONSTRAINT `directus_presets_role_foreign` FOREIGN KEY (`role`) REFERENCES `directus_roles` (`id`) ON DELETE CASCADE,
  CONSTRAINT `directus_presets_user_foreign` FOREIGN KEY (`user`) REFERENCES `directus_users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `directus_presets`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `directus_presets` WRITE;
/*!40000 ALTER TABLE `directus_presets` DISABLE KEYS */;
INSERT INTO `directus_presets` VALUES
(1,NULL,'58ce3994-5181-45f5-b56b-459fed84ed9b',NULL,'clientes',NULL,NULL,'{\"tabular\":{\"page\":1}}',NULL,NULL,NULL,'bookmark',NULL),
(2,NULL,'58ce3994-5181-45f5-b56b-459fed84ed9b',NULL,'telefonocliente',NULL,NULL,'{\"tabular\":{\"page\":1}}',NULL,NULL,NULL,'bookmark',NULL),
(3,NULL,'58ce3994-5181-45f5-b56b-459fed84ed9b',NULL,'tbmantenimiento',NULL,NULL,'{\"tabular\":{\"page\":1}}',NULL,NULL,NULL,'bookmark',NULL),
(4,NULL,'58ce3994-5181-45f5-b56b-459fed84ed9b',NULL,'tbinventarioalmacen',NULL,NULL,'{\"tabular\":{\"page\":1}}',NULL,NULL,NULL,'bookmark',NULL),
(5,NULL,'58ce3994-5181-45f5-b56b-459fed84ed9b',NULL,'envios',NULL,NULL,'{\"tabular\":{\"page\":1,\"fields\":[\"categoria_paquete\",\"fkdirecciondestino\",\"imagen\",\"paquetes\",\"numeroguia\"]}}',NULL,NULL,NULL,'bookmark',NULL),
(6,NULL,'58ce3994-5181-45f5-b56b-459fed84ed9b',NULL,'historialrastreo',NULL,NULL,'{\"tabular\":{\"page\":1}}',NULL,NULL,NULL,'bookmark',NULL),
(7,NULL,'58ce3994-5181-45f5-b56b-459fed84ed9b',NULL,'choferes',NULL,NULL,'{\"tabular\":{\"page\":1}}',NULL,NULL,NULL,'bookmark',NULL),
(8,NULL,'58ce3994-5181-45f5-b56b-459fed84ed9b',NULL,'estados',NULL,NULL,'{\"tabular\":{\"page\":1}}',NULL,NULL,NULL,'bookmark',NULL),
(9,NULL,'58ce3994-5181-45f5-b56b-459fed84ed9b',NULL,'flotas',NULL,NULL,'{\"tabular\":{\"page\":1}}',NULL,NULL,NULL,'bookmark',NULL),
(10,NULL,'58ce3994-5181-45f5-b56b-459fed84ed9b',NULL,'incidencias',NULL,NULL,'{\"tabular\":{\"page\":1}}',NULL,NULL,NULL,'bookmark',NULL),
(11,NULL,'58ce3994-5181-45f5-b56b-459fed84ed9b',NULL,'direccioncliente',NULL,NULL,'{\"tabular\":{\"page\":1}}',NULL,NULL,NULL,'bookmark',NULL),
(12,NULL,'58ce3994-5181-45f5-b56b-459fed84ed9b',NULL,'pagos',NULL,NULL,'{\"tabular\":{\"page\":1}}',NULL,NULL,NULL,'bookmark',NULL),
(13,NULL,'58ce3994-5181-45f5-b56b-459fed84ed9b',NULL,'paquetesdetalle',NULL,NULL,'{\"tabular\":{\"page\":1}}',NULL,NULL,NULL,'bookmark',NULL),
(14,NULL,'58ce3994-5181-45f5-b56b-459fed84ed9b',NULL,'sucursales',NULL,NULL,'{\"tabular\":{\"page\":1}}',NULL,NULL,NULL,'bookmark',NULL),
(15,NULL,'58ce3994-5181-45f5-b56b-459fed84ed9b',NULL,'directus_users',NULL,'tabular','{\"tabular\":{\"sort\":[\"email\"],\"fields\":[\"avatar\",\"first_name\",\"last_name\",\"email\",\"role\"],\"page\":1}}','{\"tabular\":{\"widths\":{\"avatar\":36,\"first_name\":200,\"last_name\":200,\"email\":300,\"role\":200}}}',NULL,NULL,'bookmark',NULL),
(16,NULL,'58ce3994-5181-45f5-b56b-459fed84ed9b',NULL,'choferes_flotas',NULL,NULL,'{\"tabular\":{\"fields\":[\"choferes_id\",\"id\",\"flotas_id\",\"choferes_id.vehiculos\"]}}',NULL,NULL,NULL,'bookmark',NULL);
/*!40000 ALTER TABLE `directus_presets` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `directus_relations`
--

DROP TABLE IF EXISTS `directus_relations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `directus_relations` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `many_collection` varchar(64) NOT NULL,
  `many_field` varchar(64) NOT NULL,
  `one_collection` varchar(64) DEFAULT NULL,
  `one_field` varchar(64) DEFAULT NULL,
  `one_collection_field` varchar(64) DEFAULT NULL,
  `one_allowed_collections` text DEFAULT NULL,
  `junction_field` varchar(64) DEFAULT NULL,
  `sort_field` varchar(64) DEFAULT NULL,
  `one_deselect_action` varchar(255) NOT NULL DEFAULT 'nullify',
  PRIMARY KEY (`id`),
  KEY `directus_relations_many_collection_foreign` (`many_collection`),
  KEY `directus_relations_one_collection_foreign` (`one_collection`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `directus_relations`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `directus_relations` WRITE;
/*!40000 ALTER TABLE `directus_relations` DISABLE KEYS */;
INSERT INTO `directus_relations` VALUES
(1,'choferes_flotas','flotas_id','flotas',NULL,NULL,NULL,'choferes_id',NULL,'nullify'),
(2,'choferes_flotas','choferes_id','choferes','vehiculos',NULL,NULL,'flotas_id',NULL,'delete'),
(3,'flotas','imagen','directus_files',NULL,NULL,NULL,NULL,NULL,'nullify'),
(4,'choferes','imagen','directus_files',NULL,NULL,NULL,NULL,NULL,'nullify'),
(5,'incidencias','imagen','directus_files',NULL,NULL,NULL,NULL,NULL,'nullify'),
(6,'envios','imagen','directus_files',NULL,NULL,NULL,NULL,NULL,'nullify'),
(7,'pagos','imagen','directus_files',NULL,NULL,NULL,NULL,NULL,'nullify'),
(8,'tbmantenimiento','imagen','directus_files',NULL,NULL,NULL,NULL,NULL,'nullify'),
(9,'ejemplos_campos','origen','origenes_ejemplo',NULL,NULL,NULL,NULL,NULL,'nullify'),
(10,'paquetesdetalle','fkenvio','envios','paquetes',NULL,NULL,NULL,NULL,'delete'),
(11,'historialrastreo','fksucursal','sucursales',NULL,NULL,NULL,NULL,NULL,'nullify');
/*!40000 ALTER TABLE `directus_relations` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `directus_revisions`
--

DROP TABLE IF EXISTS `directus_revisions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `directus_revisions` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `activity` int(10) unsigned NOT NULL,
  `collection` varchar(64) NOT NULL,
  `item` varchar(255) NOT NULL,
  `data` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`data`)),
  `delta` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`delta`)),
  `parent` int(10) unsigned DEFAULT NULL,
  `version` char(36) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `directus_revisions_collection_foreign` (`collection`),
  KEY `directus_revisions_parent_foreign` (`parent`),
  KEY `directus_revisions_activity_foreign` (`activity`),
  KEY `directus_revisions_version_foreign` (`version`),
  CONSTRAINT `directus_revisions_activity_foreign` FOREIGN KEY (`activity`) REFERENCES `directus_activity` (`id`) ON DELETE CASCADE,
  CONSTRAINT `directus_revisions_parent_foreign` FOREIGN KEY (`parent`) REFERENCES `directus_revisions` (`id`),
  CONSTRAINT `directus_revisions_version_foreign` FOREIGN KEY (`version`) REFERENCES `directus_versions` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `directus_revisions`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `directus_revisions` WRITE;
/*!40000 ALTER TABLE `directus_revisions` DISABLE KEYS */;
/*!40000 ALTER TABLE `directus_revisions` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `directus_roles`
--

DROP TABLE IF EXISTS `directus_roles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `directus_roles` (
  `id` char(36) NOT NULL,
  `name` varchar(100) NOT NULL,
  `icon` varchar(64) NOT NULL DEFAULT 'supervised_user_circle',
  `description` text DEFAULT NULL,
  `parent` char(36) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `directus_roles_parent_foreign` (`parent`),
  CONSTRAINT `directus_roles_parent_foreign` FOREIGN KEY (`parent`) REFERENCES `directus_roles` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `directus_roles`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `directus_roles` WRITE;
/*!40000 ALTER TABLE `directus_roles` DISABLE KEYS */;
INSERT INTO `directus_roles` VALUES
('5d10ebdf-c040-49cf-9b91-5afdf9fae3ef','Cliente','person','Clientes que rastrean sus env�os',NULL),
('8e29d7a6-979d-4693-884a-653d20117ef3','Administrator','verified','$t:admin_description',NULL);
/*!40000 ALTER TABLE `directus_roles` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `directus_sessions`
--

DROP TABLE IF EXISTS `directus_sessions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `directus_sessions` (
  `token` varchar(64) NOT NULL,
  `user` char(36) DEFAULT NULL,
  `expires` timestamp NOT NULL,
  `ip` varchar(255) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `share` char(36) DEFAULT NULL,
  `origin` varchar(255) DEFAULT NULL,
  `next_token` varchar(64) DEFAULT NULL,
  `oauth_client` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`token`),
  KEY `directus_sessions_user_foreign` (`user`),
  KEY `directus_sessions_share_foreign` (`share`),
  KEY `directus_sessions_oauth_client_index` (`oauth_client`),
  CONSTRAINT `directus_sessions_oauth_client_foreign` FOREIGN KEY (`oauth_client`) REFERENCES `directus_oauth_clients` (`client_id`) ON DELETE CASCADE,
  CONSTRAINT `directus_sessions_share_foreign` FOREIGN KEY (`share`) REFERENCES `directus_shares` (`id`) ON DELETE CASCADE,
  CONSTRAINT `directus_sessions_user_foreign` FOREIGN KEY (`user`) REFERENCES `directus_users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `directus_sessions`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `directus_sessions` WRITE;
/*!40000 ALTER TABLE `directus_sessions` DISABLE KEYS */;
/*!40000 ALTER TABLE `directus_sessions` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `directus_settings`
--

DROP TABLE IF EXISTS `directus_settings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `directus_settings` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `project_name` varchar(100) NOT NULL DEFAULT 'Directus',
  `project_url` varchar(255) DEFAULT NULL,
  `project_color` varchar(255) NOT NULL DEFAULT '#6644FF',
  `project_logo` char(36) DEFAULT NULL,
  `public_foreground` char(36) DEFAULT NULL,
  `public_background` char(36) DEFAULT NULL,
  `public_note` text DEFAULT NULL,
  `auth_login_attempts` int(10) unsigned DEFAULT 25,
  `auth_password_policy` varchar(100) DEFAULT NULL,
  `storage_asset_transform` varchar(7) DEFAULT 'all',
  `storage_asset_presets` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`storage_asset_presets`)),
  `custom_css` text DEFAULT NULL,
  `storage_default_folder` char(36) DEFAULT NULL,
  `basemaps` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`basemaps`)),
  `mapbox_key` varchar(255) DEFAULT NULL,
  `module_bar` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`module_bar`)),
  `project_descriptor` varchar(100) DEFAULT NULL,
  `default_language` varchar(255) NOT NULL DEFAULT 'en-US',
  `custom_aspect_ratios` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`custom_aspect_ratios`)),
  `public_favicon` char(36) DEFAULT NULL,
  `default_appearance` varchar(255) NOT NULL DEFAULT 'auto',
  `default_theme_light` varchar(255) DEFAULT NULL,
  `theme_light_overrides` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`theme_light_overrides`)),
  `default_theme_dark` varchar(255) DEFAULT NULL,
  `theme_dark_overrides` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`theme_dark_overrides`)),
  `report_error_url` varchar(255) DEFAULT NULL,
  `report_bug_url` varchar(255) DEFAULT NULL,
  `report_feature_url` varchar(255) DEFAULT NULL,
  `public_registration` tinyint(1) NOT NULL DEFAULT 0,
  `public_registration_verify_email` tinyint(1) NOT NULL DEFAULT 1,
  `public_registration_role` char(36) DEFAULT NULL,
  `public_registration_email_filter` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`public_registration_email_filter`)),
  `visual_editor_urls` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`visual_editor_urls`)),
  `project_id` char(36) DEFAULT NULL,
  `mcp_enabled` tinyint(1) NOT NULL DEFAULT 0,
  `mcp_allow_deletes` tinyint(1) NOT NULL DEFAULT 0,
  `mcp_prompts_collection` varchar(255) DEFAULT NULL,
  `mcp_system_prompt_enabled` tinyint(1) NOT NULL DEFAULT 1,
  `mcp_system_prompt` text DEFAULT NULL,
  `project_owner` varchar(255) DEFAULT NULL,
  `project_usage` varchar(255) DEFAULT NULL,
  `org_name` varchar(255) DEFAULT NULL,
  `product_updates` tinyint(1) DEFAULT NULL,
  `project_status` varchar(255) DEFAULT NULL,
  `ai_openai_api_key` text DEFAULT NULL,
  `ai_anthropic_api_key` text DEFAULT NULL,
  `ai_system_prompt` text DEFAULT NULL,
  `ai_google_api_key` text DEFAULT NULL,
  `ai_openai_compatible_api_key` text DEFAULT NULL,
  `ai_openai_compatible_base_url` text DEFAULT NULL,
  `ai_openai_compatible_name` text DEFAULT NULL,
  `ai_openai_compatible_models` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`ai_openai_compatible_models`)),
  `ai_openai_compatible_headers` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`ai_openai_compatible_headers`)),
  `ai_openai_allowed_models` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`ai_openai_allowed_models`)),
  `ai_anthropic_allowed_models` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`ai_anthropic_allowed_models`)),
  `ai_google_allowed_models` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`ai_google_allowed_models`)),
  `collaborative_editing_enabled` tinyint(1) NOT NULL DEFAULT 0,
  `ai_translation_default_model` text DEFAULT NULL,
  `ai_translation_glossary` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`ai_translation_glossary`)),
  `ai_translation_style_guide` text DEFAULT NULL,
  `license_key` varchar(255) DEFAULT NULL,
  `license_token` text DEFAULT NULL,
  `mcp_oauth_enabled` tinyint(1) NOT NULL DEFAULT 0,
  `mcp_oauth_dcr_enabled` tinyint(1) NOT NULL DEFAULT 0,
  `mcp_oauth_cimd_enabled` tinyint(1) NOT NULL DEFAULT 0,
  `default_save_action` varchar(255) NOT NULL DEFAULT 'save-and-quit',
  PRIMARY KEY (`id`),
  KEY `directus_settings_project_logo_foreign` (`project_logo`),
  KEY `directus_settings_public_foreground_foreign` (`public_foreground`),
  KEY `directus_settings_public_background_foreign` (`public_background`),
  KEY `directus_settings_storage_default_folder_foreign` (`storage_default_folder`),
  KEY `directus_settings_public_favicon_foreign` (`public_favicon`),
  KEY `directus_settings_public_registration_role_foreign` (`public_registration_role`),
  CONSTRAINT `directus_settings_project_logo_foreign` FOREIGN KEY (`project_logo`) REFERENCES `directus_files` (`id`),
  CONSTRAINT `directus_settings_public_background_foreign` FOREIGN KEY (`public_background`) REFERENCES `directus_files` (`id`),
  CONSTRAINT `directus_settings_public_favicon_foreign` FOREIGN KEY (`public_favicon`) REFERENCES `directus_files` (`id`),
  CONSTRAINT `directus_settings_public_foreground_foreign` FOREIGN KEY (`public_foreground`) REFERENCES `directus_files` (`id`),
  CONSTRAINT `directus_settings_public_registration_role_foreign` FOREIGN KEY (`public_registration_role`) REFERENCES `directus_roles` (`id`) ON DELETE SET NULL,
  CONSTRAINT `directus_settings_storage_default_folder_foreign` FOREIGN KEY (`storage_default_folder`) REFERENCES `directus_folders` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `directus_settings`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `directus_settings` WRITE;
/*!40000 ALTER TABLE `directus_settings` DISABLE KEYS */;
INSERT INTO `directus_settings` VALUES
(1,'Directus',NULL,'#6644FF',NULL,NULL,NULL,NULL,25,NULL,'all',NULL,NULL,NULL,NULL,NULL,NULL,NULL,'en-US',NULL,NULL,'auto',NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,'5d10ebdf-c040-49cf-9b91-5afdf9fae3ef',NULL,NULL,'01a1d713-33b1-77cf-ae64-e4bdcf4fa22b',0,0,NULL,1,NULL,'admin@applogistica.com','community',NULL,0,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,'[\"gpt-5.4-nano\",\"gpt-5.4-mini\",\"gpt-5.4\"]','[\"claude-haiku-4-5\",\"claude-sonnet-4-6\"]','[\"gemini-3-pro-preview\",\"gemini-3-flash-preview\",\"gemini-2.5-pro\",\"gemini-2.5-flash\"]',0,NULL,NULL,NULL,NULL,NULL,0,0,0,'save-and-quit');
/*!40000 ALTER TABLE `directus_settings` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `directus_shares`
--

DROP TABLE IF EXISTS `directus_shares`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `directus_shares` (
  `id` char(36) NOT NULL,
  `name` varchar(255) DEFAULT NULL,
  `collection` varchar(64) NOT NULL,
  `item` varchar(255) NOT NULL,
  `role` char(36) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `user_created` char(36) DEFAULT NULL,
  `date_created` timestamp NULL DEFAULT current_timestamp(),
  `date_start` timestamp NULL DEFAULT NULL,
  `date_end` timestamp NULL DEFAULT NULL,
  `times_used` int(11) DEFAULT 0,
  `max_uses` int(11) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `directus_shares_role_foreign` (`role`),
  KEY `directus_shares_user_created_foreign` (`user_created`),
  KEY `directus_shares_collection_foreign` (`collection`),
  CONSTRAINT `directus_shares_collection_foreign` FOREIGN KEY (`collection`) REFERENCES `directus_collections` (`collection`) ON DELETE CASCADE,
  CONSTRAINT `directus_shares_role_foreign` FOREIGN KEY (`role`) REFERENCES `directus_roles` (`id`) ON DELETE CASCADE,
  CONSTRAINT `directus_shares_user_created_foreign` FOREIGN KEY (`user_created`) REFERENCES `directus_users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `directus_shares`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `directus_shares` WRITE;
/*!40000 ALTER TABLE `directus_shares` DISABLE KEYS */;
/*!40000 ALTER TABLE `directus_shares` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `directus_translations`
--

DROP TABLE IF EXISTS `directus_translations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `directus_translations` (
  `id` char(36) NOT NULL,
  `language` varchar(255) NOT NULL,
  `key` varchar(255) NOT NULL,
  `value` text NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `directus_translations`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `directus_translations` WRITE;
/*!40000 ALTER TABLE `directus_translations` DISABLE KEYS */;
/*!40000 ALTER TABLE `directus_translations` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `directus_users`
--

DROP TABLE IF EXISTS `directus_users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `directus_users` (
  `id` char(36) NOT NULL,
  `first_name` varchar(50) DEFAULT NULL,
  `last_name` varchar(50) DEFAULT NULL,
  `email` varchar(128) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `location` varchar(255) DEFAULT NULL,
  `title` varchar(50) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `tags` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`tags`)),
  `avatar` char(36) DEFAULT NULL,
  `language` varchar(255) DEFAULT NULL,
  `tfa_secret` varchar(255) DEFAULT NULL,
  `status` varchar(16) NOT NULL DEFAULT 'active',
  `role` char(36) DEFAULT NULL,
  `token` varchar(255) DEFAULT NULL,
  `last_access` timestamp NULL DEFAULT NULL,
  `last_page` varchar(255) DEFAULT NULL,
  `provider` varchar(128) NOT NULL DEFAULT 'default',
  `external_identifier` varchar(255) DEFAULT NULL,
  `auth_data` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`auth_data`)),
  `email_notifications` tinyint(1) DEFAULT 1,
  `appearance` varchar(255) DEFAULT NULL,
  `theme_dark` varchar(255) DEFAULT NULL,
  `theme_light` varchar(255) DEFAULT NULL,
  `theme_light_overrides` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`theme_light_overrides`)),
  `theme_dark_overrides` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`theme_dark_overrides`)),
  `text_direction` varchar(255) NOT NULL DEFAULT 'auto',
  PRIMARY KEY (`id`),
  UNIQUE KEY `directus_users_external_identifier_unique` (`external_identifier`),
  UNIQUE KEY `directus_users_email_unique` (`email`),
  UNIQUE KEY `directus_users_token_unique` (`token`),
  KEY `directus_users_role_foreign` (`role`),
  CONSTRAINT `directus_users_role_foreign` FOREIGN KEY (`role`) REFERENCES `directus_roles` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `directus_users`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `directus_users` WRITE;
/*!40000 ALTER TABLE `directus_users` DISABLE KEYS */;
INSERT INTO `directus_users` VALUES
('58ce3994-5181-45f5-b56b-459fed84ed9b','Admin','User','admin@applogistica.com','$argon2id$v=19$m=65536,t=3,p=4$V+cfnMm7i+Mir/Mug8Nxow$uqCkkibsNV3XPh6NuB9FjObJ4avv8SgAkPerlGAF8rA',NULL,NULL,NULL,NULL,NULL,NULL,NULL,'active','8e29d7a6-979d-4693-884a-653d20117ef3',NULL,NULL,NULL,'default',NULL,NULL,1,NULL,NULL,NULL,NULL,NULL,'auto'),
('9fe2329c-2ee8-4cf8-8ad9-8ca8f2f5f0c6','Prueba',NULL,'ana.gonzalez@example.com','$argon2id$v=19$m=65536,t=3,p=4$/fRmPNUI1wtOhHzvGKuTeA$ma3KmYKqO/ZbG6bp1H7Tbs40yX012qSXfOqMa15dzOE',NULL,NULL,NULL,NULL,NULL,NULL,NULL,'active','5d10ebdf-c040-49cf-9b91-5afdf9fae3ef',NULL,NULL,NULL,'default',NULL,NULL,1,NULL,NULL,NULL,NULL,NULL,'auto'),
('a1c2f124-1e85-4272-941c-d9a3c5437469','Juan',NULL,'juan.hernandez@example.com','$argon2id$v=19$m=65536,t=3,p=4$0GIa3Kft/PLAR9zSGzi1BQ$8bf77mrPPtBaGZeGnfC5y/C7DIu5ARQw6T5iKJ+xZQ8',NULL,NULL,NULL,NULL,NULL,NULL,NULL,'active','5d10ebdf-c040-49cf-9b91-5afdf9fae3ef',NULL,NULL,NULL,'default',NULL,NULL,1,NULL,NULL,NULL,NULL,NULL,'auto');
/*!40000 ALTER TABLE `directus_users` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `directus_versions`
--

DROP TABLE IF EXISTS `directus_versions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `directus_versions` (
  `id` char(36) NOT NULL,
  `key` varchar(64) NOT NULL,
  `name` varchar(255) DEFAULT NULL,
  `collection` varchar(64) NOT NULL,
  `item` varchar(255) DEFAULT NULL,
  `hash` varchar(255) DEFAULT NULL,
  `date_created` timestamp NULL DEFAULT current_timestamp(),
  `date_updated` timestamp NULL DEFAULT current_timestamp(),
  `user_created` char(36) DEFAULT NULL,
  `user_updated` char(36) DEFAULT NULL,
  `delta` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`delta`)),
  PRIMARY KEY (`id`),
  KEY `directus_versions_collection_foreign` (`collection`),
  KEY `directus_versions_user_created_foreign` (`user_created`),
  KEY `directus_versions_user_updated_foreign` (`user_updated`),
  CONSTRAINT `directus_versions_collection_foreign` FOREIGN KEY (`collection`) REFERENCES `directus_collections` (`collection`) ON DELETE CASCADE,
  CONSTRAINT `directus_versions_user_created_foreign` FOREIGN KEY (`user_created`) REFERENCES `directus_users` (`id`) ON DELETE SET NULL,
  CONSTRAINT `directus_versions_user_updated_foreign` FOREIGN KEY (`user_updated`) REFERENCES `directus_users` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `directus_versions`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `directus_versions` WRITE;
/*!40000 ALTER TABLE `directus_versions` DISABLE KEYS */;
/*!40000 ALTER TABLE `directus_versions` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `ejemplos_campos`
--

DROP TABLE IF EXISTS `ejemplos_campos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `ejemplos_campos` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  `correo` varchar(100) NOT NULL,
  `telefono` varchar(20) DEFAULT NULL,
  `sitio_web` varchar(100) DEFAULT NULL,
  `descripcion` text DEFAULT NULL,
  `edad` int(11) DEFAULT NULL,
  `monto` decimal(10,2) NOT NULL,
  `tipo` enum('curso','taller') NOT NULL,
  `modalidad` enum('presencial','en_linea') NOT NULL,
  `tecnologias` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL CHECK (json_valid(`tecnologias`)),
  `canales` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL CHECK (json_valid(`canales`)),
  `acepta_terminos` tinyint(1) NOT NULL DEFAULT 0,
  `recibir_avisos` tinyint(1) NOT NULL DEFAULT 0,
  `prioridad` int(11) NOT NULL DEFAULT 3,
  `fecha_evento` date DEFAULT NULL,
  `hora_evento` time DEFAULT NULL,
  `estado` enum('pendiente','confirmado','cancelado') NOT NULL DEFAULT 'pendiente',
  `origen` int(10) unsigned NOT NULL,
  `fecha_envio` timestamp NOT NULL,
  `fecha_creacion` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `ejemplos_campos_origen_foreign` (`origen`),
  CONSTRAINT `ejemplos_campos_origen_foreign` FOREIGN KEY (`origen`) REFERENCES `origenes_ejemplo` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `ejemplos_campos`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `ejemplos_campos` WRITE;
/*!40000 ALTER TABLE `ejemplos_campos` DISABLE KEYS */;
/*!40000 ALTER TABLE `ejemplos_campos` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `envios`
--

DROP TABLE IF EXISTS `envios`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `envios` (
  `idenvio` int(11) NOT NULL AUTO_INCREMENT,
  `numeroguia` varchar(10) NOT NULL,
  `fkcliente` int(11) NOT NULL,
  `fkdireccionorigen` int(11) NOT NULL,
  `fkdirecciondestino` int(11) NOT NULL,
  `categoria_paquete` enum('Electrónica y Computación','Ropa y Calzado','Alimentos y Bebidas','Hogar y Muebles','Farmacia y Salud','Herramientas y Ferretería','Automotriz y Refacciones','Deportes y Aire Libre','Papelería y Oficina','Documentos','Juguetes y Bebés','Otros') NOT NULL,
  `tipo_cuidado` enum('Estándar / Sin Cuidados Especiales','Frágil - Manejo Delicado','Mantener en Refrigeración (2°C a 8°C)','Congelación (-18°C o menor)','Mantener en Lugar Seco / Proteger de Humedad','Proteger de la Luz Solar Directa','Material Peligroso / Inflamable','Este Lado Hacia Arriba') NOT NULL DEFAULT 'Estándar / Sin Cuidados Especiales',
  `estado_actual` enum('Pendiente de Preparación','Empacado','Listo para Recolección','En Centro de Distribución','En Tránsito','En Ruta de Entrega','Intento Fallido de Entrega','Entregado','Devuelto','Cancelado') NOT NULL DEFAULT 'Pendiente de Preparación',
  `fkvehiculo` int(11) DEFAULT NULL,
  `fkchofer` int(11) DEFAULT NULL,
  `costoenvio` decimal(10,2) NOT NULL,
  `fechadeenvio` datetime DEFAULT current_timestamp(),
  `fechadeentrega` datetime DEFAULT NULL,
  `imagen` char(36) DEFAULT NULL,
  PRIMARY KEY (`idenvio`),
  UNIQUE KEY `numeroguia` (`numeroguia`),
  KEY `fkcliente` (`fkcliente`),
  KEY `fkdireccionorigen` (`fkdireccionorigen`),
  KEY `fkdirecciondestino` (`fkdirecciondestino`),
  KEY `fkvehiculo` (`fkvehiculo`),
  KEY `fkchofer` (`fkchofer`),
  KEY `envios_imagen_foreign` (`imagen`),
  CONSTRAINT `envios_ibfk_1` FOREIGN KEY (`fkcliente`) REFERENCES `clientes` (`idcliente`),
  CONSTRAINT `envios_ibfk_2` FOREIGN KEY (`fkdireccionorigen`) REFERENCES `direccioncliente` (`iddircliente`),
  CONSTRAINT `envios_ibfk_3` FOREIGN KEY (`fkdirecciondestino`) REFERENCES `direccioncliente` (`iddircliente`),
  CONSTRAINT `envios_ibfk_4` FOREIGN KEY (`fkvehiculo`) REFERENCES `flotas` (`idvehiculo`),
  CONSTRAINT `envios_ibfk_5` FOREIGN KEY (`fkchofer`) REFERENCES `choferes` (`idchofer`),
  CONSTRAINT `envios_imagen_foreign` FOREIGN KEY (`imagen`) REFERENCES `directus_files` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=20 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `envios`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `envios` WRITE;
/*!40000 ALTER TABLE `envios` DISABLE KEYS */;
INSERT INTO `envios` VALUES
(1,'GUIA000001',1,1,2,'Electrónica y Computación','Frágil - Manejo Delicado','Entregado',1,1,250.00,'2026-10-25 09:30:00','2026-10-25 15:45:00',NULL),
(2,'GUIA000002',2,3,1,'Alimentos y Bebidas','Mantener en Refrigeración (2°C a 8°C)','Entregado',2,2,480.50,'2026-10-29 08:15:00','2026-10-29 17:20:00',NULL),
(3,'GUIA000003',3,4,5,'Ropa y Calzado','Estándar / Sin Cuidados Especiales','En Tránsito',3,3,320.00,'2026-10-28 14:00:00',NULL,NULL),
(4,'GUIA000004',4,5,4,'Hogar y Muebles','Proteger de la Luz Solar Directa','Entregado',4,4,1250.00,'2026-10-27 11:20:00','2026-12-09 04:15:00',NULL),
(5,'GUIA000005',5,6,3,'Papelería y Oficina','Estándar / Sin Cuidados Especiales','Pendiente de Preparación',NULL,NULL,180.00,'2026-10-30 08:00:00',NULL,NULL),
(6,'GUIA000006',6,7,2,'Herramientas y Ferretería','Mantener en Lugar Seco / Proteger de Humedad','En Tránsito',5,5,2400.00,'2026-10-28 16:45:00',NULL,NULL),
(7,'GUIA000007',7,8,6,'Automotriz y Refacciones','Material Peligroso / Inflamable','Intento Fallido de Entrega',6,6,750.00,'2026-10-29 10:10:00',NULL,NULL),
(8,'GUIA000008',8,9,7,'Alimentos y Bebidas','Congelación (-18°C o menor)','Empacado',NULL,NULL,390.00,'2026-10-30 11:00:00',NULL,NULL),
(9,'GUIA000009',9,10,1,'Farmacia y Salud','Frágil - Manejo Delicado','Entregado',7,7,210.00,'2026-10-26 13:00:00','2026-10-27 09:30:00',NULL),
(10,'GUIA000010',10,1,10,'Deportes y Aire Libre','Estándar / Sin Cuidados Especiales','Listo para Recolección',9,8,420.00,'2026-10-30 13:30:00',NULL,NULL),
(16,'GUI-2026-1',4,4,7,'Electrónica y Computación','Frágil - Manejo Delicado','Pendiente de Preparación',NULL,NULL,185.00,'2026-12-09 04:31:55',NULL,NULL),
(19,'LGM843HMWE',4,3,4,'Hogar y Muebles','Estándar / Sin Cuidados Especiales','Pendiente de Preparación',6,9,500.00,'2026-12-09 06:44:28',NULL,NULL);
/*!40000 ALTER TABLE `envios` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_uca1400_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'STRICT_TRANS_TABLES,ERROR_FOR_DIVISION_BY_ZERO,NO_AUTO_CREATE_USER,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER trg_envios_bi BEFORE INSERT ON envios FOR EACH ROW
BEGIN
  IF NEW.estado_actual = 'Entregado' THEN
    SET NEW.fechadeentrega = COALESCE(NEW.fechadeentrega, NOW());
  ELSE
    SET NEW.fechadeentrega = NULL;
  END IF;
END 
*/;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_uca1400_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'STRICT_TRANS_TABLES,ERROR_FOR_DIVISION_BY_ZERO,NO_AUTO_CREATE_USER,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER trg_envios_ai AFTER INSERT ON envios FOR EACH ROW
BEGIN
  INSERT INTO historialrastreo (fkenvio, estado, ubicacion, comentarios, fechaevento)
  SELECT NEW.idenvio, NEW.estado_actual, m.munnombre, 'Envío registrado',
         COALESCE(NEW.fechadeenvio, NOW())
    FROM direccioncliente d
    LEFT JOIN municipios m ON m.idmunicipio = d.fkmunicipio
   WHERE d.iddircliente = NEW.fkdireccionorigen;
END 
*/;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_uca1400_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'STRICT_TRANS_TABLES,ERROR_FOR_DIVISION_BY_ZERO,NO_AUTO_CREATE_USER,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER trg_envios_bu BEFORE UPDATE ON envios FOR EACH ROW
BEGIN
  IF NEW.estado_actual = 'Entregado' THEN
    SET NEW.fechadeentrega = COALESCE(NEW.fechadeentrega, NOW());
  ELSE
    SET NEW.fechadeentrega = NULL;
  END IF;
END 
*/;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_uca1400_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'STRICT_TRANS_TABLES,ERROR_FOR_DIVISION_BY_ZERO,NO_AUTO_CREATE_USER,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER trg_envios_au AFTER UPDATE ON envios FOR EACH ROW
BEGIN
  IF NOT (OLD.estado_actual <=> NEW.estado_actual) AND NOT (NEW.estado_actual <=> (
        SELECT estado FROM historialrastreo WHERE fkenvio = NEW.idenvio
         ORDER BY fechaevento DESC, idhistorial DESC LIMIT 1)) THEN
    INSERT INTO historialrastreo (fkenvio, estado, comentarios, fechaevento)
    VALUES (NEW.idenvio, NEW.estado_actual, 'Estado actualizado por administración', NOW());
  END IF;
END 
*/;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;

--
-- Table structure for table `estados`
--

DROP TABLE IF EXISTS `estados`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `estados` (
  `idestado` int(11) NOT NULL AUTO_INCREMENT,
  `estadonombre` varchar(100) NOT NULL,
  `estadoclave` char(5) NOT NULL,
  `activo` tinyint(1) DEFAULT 1,
  PRIMARY KEY (`idestado`),
  UNIQUE KEY `estadonombre` (`estadonombre`),
  UNIQUE KEY `estadoclave` (`estadoclave`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `estados`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `estados` WRITE;
/*!40000 ALTER TABLE `estados` DISABLE KEYS */;
INSERT INTO `estados` VALUES
(1,'Aguascalientes','AGS',1),
(2,'Baja California','BC',1),
(3,'Baja California Sur','BCS',1),
(4,'Campeche','CAMP',1),
(5,'Chiapas','CHIS',1),
(6,'Chihuahua','CHIH',1),
(7,'Ciudad de México','CDMX',1),
(8,'Coahuila','COAH',1),
(9,'Colima','COL',1),
(10,'Durango','DGO',1);
/*!40000 ALTER TABLE `estados` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `flotas`
--

DROP TABLE IF EXISTS `flotas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `flotas` (
  `idvehiculo` int(11) NOT NULL AUTO_INCREMENT,
  `VIN` varchar(17) NOT NULL,
  `placa` varchar(7) NOT NULL,
  `marca` varchar(50) NOT NULL,
  `modelo` year(4) NOT NULL,
  `kmactual` int(11) DEFAULT 0,
  `tipo_vehiculo` enum('Motocicleta de Reparto','Automóvil de Reparto','Pick-up Ligera','Pick-up Mediana','Van de Carga','Camión Ligero (3.5 Ton)','Camión Refrigerado (3.5 Ton)','Camión Rabón','Camión Torton','Tractocamión (Tráiler)') NOT NULL,
  `capacidadkg` int(11) NOT NULL,
  `estado_flota` varchar(100) NOT NULL,
  `fechaactualizada` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `imagen` char(36) DEFAULT NULL,
  PRIMARY KEY (`idvehiculo`),
  UNIQUE KEY `VIN` (`VIN`),
  UNIQUE KEY `placa` (`placa`),
  KEY `flotas_imagen_foreign` (`imagen`),
  CONSTRAINT `flotas_imagen_foreign` FOREIGN KEY (`imagen`) REFERENCES `directus_files` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `flotas`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `flotas` WRITE;
/*!40000 ALTER TABLE `flotas` DISABLE KEYS */;
INSERT INTO `flotas` VALUES
(1,'3N1AB7AP8KL102938','ABC1234','Nissan',2021,45200,'Automóvil de Reparto',450,'Disponible','2026-12-09 06:11:02',NULL),
(2,'1G1BE5SM4H7182940','XYZ5678','General Motors',2020,78150,'Pick-up Ligera',800,'En Ruta','2026-11-13 22:41:31',NULL),
(3,'3VW2K7AJ5EM583920','JKM9012','Volkswagen',2022,28400,'Automóvil de Reparto',400,'Disponible','2026-12-09 20:17:37',NULL),
(4,'4T1B11HK2NU492019','LMN3456','Toyota',2023,14200,'Automóvil de Reparto',550,'Asignado','2026-12-09 06:11:02',NULL),
(5,'1FTFW1ED4MFA82910','PQR7890','Ford',2019,115600,'Pick-up Mediana',1200,'En Mantenimiento Preventivo','2026-11-13 22:41:31',NULL),
(6,'1HGCR2F83HA294019','RST2345','Honda',2021,52300,'Automóvil de Reparto',450,'En Ruta','2026-12-09 06:11:02',NULL),
(7,'JM1BN1M48H1829304','UVW6789','Mazda',2022,33100,'Automóvil de Reparto',400,'En Taller Mecánico','2026-12-09 06:11:02',NULL),
(8,'3KPF24AD8LE294018','BCD0123','Kia',2020,89450,'Automóvil de Reparto',550,'Fuera de Servicio','2026-12-09 06:11:02',NULL),
(9,'KMHD84LF9JU392018','EFG4567','Hyundai',2024,8500,'Van de Carga',950,'Disponible','2026-12-09 06:11:02',NULL),
(10,'3C4PDCAB8KT294019','HIJ8901','Stellantis',2018,142300,'Camión Ligero (3.5 Ton)',3500,'En Espera de Refacciones','2026-11-13 22:41:31',NULL);
/*!40000 ALTER TABLE `flotas` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `historialrastreo`
--

DROP TABLE IF EXISTS `historialrastreo`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `historialrastreo` (
  `idhistorial` int(11) NOT NULL AUTO_INCREMENT,
  `fkenvio` int(11) NOT NULL,
  `estado` enum('Pendiente de Preparación','Empacado','Listo para Recolección','En Centro de Distribución','En Tránsito','En Ruta de Entrega','Intento Fallido de Entrega','Entregado','Devuelto','Cancelado') NOT NULL,
  `fksucursal` int(11) DEFAULT NULL,
  `ubicacion` varchar(150) DEFAULT NULL,
  `comentarios` text DEFAULT NULL,
  `fechaevento` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`idhistorial`),
  KEY `idx_historial_envio_fecha` (`fkenvio`,`fechaevento`),
  KEY `historialrastreo_ibfk_2` (`fksucursal`),
  CONSTRAINT `historialrastreo_ibfk_1` FOREIGN KEY (`fkenvio`) REFERENCES `envios` (`idenvio`) ON DELETE CASCADE,
  CONSTRAINT `historialrastreo_ibfk_2` FOREIGN KEY (`fksucursal`) REFERENCES `sucursales` (`idsucursal`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=22 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `historialrastreo`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `historialrastreo` WRITE;
/*!40000 ALTER TABLE `historialrastreo` DISABLE KEYS */;
INSERT INTO `historialrastreo` VALUES
(1,1,'Empacado',2,'CEDIS Aguascalientes Central','Paquete sellado e inspeccionado con etiqueta de frágil','2026-10-25 09:30:00'),
(2,1,'En Ruta de Entrega',NULL,'Aguascalientes, Zona Centro','Unidad en tránsito con chofer asignado','2026-10-25 11:15:00'),
(3,1,'Entregado',NULL,'Aguascalientes, Av. Francisco I. Madero','Entregado exitosamente a recepción con firma de recibido','2026-10-25 15:45:00'),
(4,2,'Listo para Recolección',3,'Sucursal Calvillo','En espera de abordaje al vehículo de ruta foránea','2026-10-29 08:15:00'),
(5,2,'En Ruta de Entrega',NULL,'Aguascalientes, Zona Norte','Carga en camioneta refrigerada','2026-10-29 13:40:00'),
(6,3,'En Tránsito',NULL,'Autopista Tijuana - Mexicali km 45','Tránsito regular sin demoras climáticas','2026-10-28 14:00:00'),
(7,4,'En Centro de Distribución',4,'CEDIS Tijuana Otay','Descargado en andén 4 para reclasificación','2026-10-27 11:20:00'),
(8,6,'En Tránsito',NULL,'Carretera Federal Tuxtla - Campeche','Transporte de carga pesada en trayecto programado','2026-10-28 16:45:00'),
(9,7,'Intento Fallido de Entrega',NULL,'Calle 10, Bodega C, Campeche','Destinatario ausente en horario de entrega comercial','2026-10-29 10:10:00'),
(10,9,'Entregado',NULL,'CDMX, Calle Colima, Roma Norte','Recibido en caseta por personal de seguridad autorizado','2026-10-27 09:30:00'),
(11,2,'Entregado',NULL,'Aguascalientes, Zona Norte','Entregado al destinatario','2026-10-29 17:20:00'),
(12,5,'Pendiente de Preparación',NULL,'Mexicali','Envío registrado, en espera de preparación','2026-10-30 08:00:00'),
(13,8,'Empacado',8,'Tuxtla Gutiérrez','Paquete empacado y etiquetado','2026-10-30 11:00:00'),
(14,10,'Listo para Recolección',2,'Aguascalientes','Listo para que la unidad lo recoja','2026-10-30 13:30:00'),
(19,4,'Entregado',NULL,'Calle campo de aciacion','Recibio Ana','2026-12-09 04:15:00'),
(20,16,'Pendiente de Preparación',NULL,'Tijuana','Envío registrado','2026-12-09 04:31:55'),
(21,19,'Pendiente de Preparación',NULL,'Calvillo','Envío registrado','2026-12-09 06:44:28');
/*!40000 ALTER TABLE `historialrastreo` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_uca1400_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'STRICT_TRANS_TABLES,ERROR_FOR_DIVISION_BY_ZERO,NO_AUTO_CREATE_USER,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER trg_historial_ai AFTER INSERT ON historialrastreo FOR EACH ROW
BEGIN
  CALL sincronizar_estado_envio(NEW.fkenvio);
END 
*/;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_uca1400_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'STRICT_TRANS_TABLES,ERROR_FOR_DIVISION_BY_ZERO,NO_AUTO_CREATE_USER,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER trg_historial_au AFTER UPDATE ON historialrastreo FOR EACH ROW
BEGIN
  CALL sincronizar_estado_envio(NEW.fkenvio);
  IF OLD.fkenvio <> NEW.fkenvio THEN
    CALL sincronizar_estado_envio(OLD.fkenvio);
  END IF;
END 
*/;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_uca1400_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'STRICT_TRANS_TABLES,ERROR_FOR_DIVISION_BY_ZERO,NO_AUTO_CREATE_USER,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER trg_historial_ad AFTER DELETE ON historialrastreo FOR EACH ROW
BEGIN
  CALL sincronizar_estado_envio(OLD.fkenvio);
END 
*/;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;

--
-- Table structure for table `incidencias`
--

DROP TABLE IF EXISTS `incidencias`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `incidencias` (
  `idincidencia` int(11) NOT NULL AUTO_INCREMENT,
  `fkenvio` int(11) DEFAULT NULL,
  `fkvehiculo` int(11) DEFAULT NULL,
  `fkchofer` int(11) DEFAULT NULL,
  `tipo_incidencia` enum('Retraso en la Entrega','Destinatario Ausente','Dirección Incorrecta','Rechazo del Destinatario','Paquete Dañado','Paquete Extraviado','Robo','Avería del Vehículo','Accidente Vial','Clima Adverso','Otro') NOT NULL,
  `nivel_gravedad` enum('Baja','Media','Alta','Crítica') NOT NULL DEFAULT 'Media',
  `estado_incidencia` enum('Abierta','En Investigación','En Proceso','Resuelta','Cerrada') NOT NULL DEFAULT 'Abierta',
  `descripcion` text NOT NULL,
  `fechareporte` timestamp NULL DEFAULT current_timestamp(),
  `imagen` char(36) DEFAULT NULL,
  PRIMARY KEY (`idincidencia`),
  KEY `fkenvio` (`fkenvio`),
  KEY `fkvehiculo` (`fkvehiculo`),
  KEY `fkchofer` (`fkchofer`),
  KEY `incidencias_imagen_foreign` (`imagen`),
  CONSTRAINT `incidencias_ibfk_1` FOREIGN KEY (`fkenvio`) REFERENCES `envios` (`idenvio`),
  CONSTRAINT `incidencias_ibfk_2` FOREIGN KEY (`fkvehiculo`) REFERENCES `flotas` (`idvehiculo`),
  CONSTRAINT `incidencias_ibfk_3` FOREIGN KEY (`fkchofer`) REFERENCES `choferes` (`idchofer`),
  CONSTRAINT `incidencias_imagen_foreign` FOREIGN KEY (`imagen`) REFERENCES `directus_files` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `incidencias`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `incidencias` WRITE;
/*!40000 ALTER TABLE `incidencias` DISABLE KEYS */;
INSERT INTO `incidencias` VALUES
(1,1,1,1,'Retraso en la Entrega','Baja','Cerrada','Retraso de 40 minutos en entrega por congestionamiento vehicular en autopista','2026-10-25 12:30:00',NULL),
(2,NULL,5,5,'Avería del Vehículo','Alta','Resuelta','Falla en manguera de radiador con fuga de anticongelante en carretera foránea','2026-10-01 10:15:00',NULL),
(3,3,3,3,'Paquete Dañado','Media','Resuelta','Empaque exterior rasgado durante maniobra de estiba; contenido sin afectación','2026-10-28 15:20:00',NULL),
(4,7,6,6,'Rechazo del Destinatario','Media','En Proceso','Cliente rechazó paquete alegando horario fuera del convenido','2026-10-29 11:00:00',NULL),
(5,NULL,7,NULL,'Accidente Vial','Media','Resuelta','Impacto menor por alcance en estacionamiento de CEDIS; faro delantero roto','2026-10-12 08:45:00',NULL),
(6,4,NULL,NULL,'Paquete Extraviado','Crítica','En Investigación','Caja no localizada en andén 4 de transbordo en revisión de inventario','2026-10-27 12:00:00',NULL),
(7,2,2,2,'Clima Adverso','Alta','Resuelta','Paso cerrado en tramo carretero por deslave derivado de fuertes lluvias','2026-10-29 09:30:00',NULL),
(8,5,NULL,NULL,'Paquete Dañado','Media','En Proceso','Derrame accidental de líquido sobre empaque secundario en almacén','2026-10-30 08:45:00',NULL),
(9,NULL,10,NULL,'Avería del Vehículo','Alta','Cerrada','Bloqueo preventivo de transmisión manual reportado antes de iniciar ruta','2026-09-11 07:10:00',NULL),
(10,8,NULL,NULL,'Dirección Incorrecta','Baja','Abierta','Número exterior de destino inexistente en comprobante de envío','2026-10-30 11:40:00',NULL);
/*!40000 ALTER TABLE `incidencias` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `municipios`
--

DROP TABLE IF EXISTS `municipios`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `municipios` (
  `idmunicipio` int(11) NOT NULL AUTO_INCREMENT,
  `munnombre` varchar(100) NOT NULL,
  `munclave` char(5) NOT NULL,
  `fkestado` int(11) NOT NULL,
  `activo` tinyint(1) DEFAULT 1,
  PRIMARY KEY (`idmunicipio`),
  UNIQUE KEY `fkestado` (`fkestado`,`munnombre`),
  CONSTRAINT `municipios_ibfk_1` FOREIGN KEY (`fkestado`) REFERENCES `estados` (`idestado`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `municipios`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `municipios` WRITE;
/*!40000 ALTER TABLE `municipios` DISABLE KEYS */;
INSERT INTO `municipios` VALUES
(1,'Aguascalientes','AGS01',1,1),
(2,'Calvillo','AGS03',1,1),
(3,'Mexicali','BC002',2,1),
(4,'Tijuana','BC004',2,1),
(5,'La Paz','BCS03',3,1),
(6,'Campeche','CAM02',4,1),
(7,'Tuxtla Gutiérrez','CHP10',5,1),
(8,'Chihuahua','CHH19',6,1),
(9,'Juárez','CHH37',6,1),
(10,'Cuauhtémoc','CDX15',7,1);
/*!40000 ALTER TABLE `municipios` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `origenes_ejemplo`
--

DROP TABLE IF EXISTS `origenes_ejemplo`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `origenes_ejemplo` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `codigo` varchar(30) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `origenes_ejemplo_codigo_unique` (`codigo`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `origenes_ejemplo`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `origenes_ejemplo` WRITE;
/*!40000 ALTER TABLE `origenes_ejemplo` DISABLE KEYS */;
INSERT INTO `origenes_ejemplo` VALUES
(1,'app_ionic','Aplicación Ionic'),
(2,'importacion','Importación');
/*!40000 ALTER TABLE `origenes_ejemplo` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `pagos`
--

DROP TABLE IF EXISTS `pagos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `pagos` (
  `idpago` int(11) NOT NULL AUTO_INCREMENT,
  `fkenvio` int(11) NOT NULL,
  `monto` decimal(10,2) NOT NULL,
  `metodo_pago` enum('Efectivo','Tarjeta de Crédito','Tarjeta de Débito','Transferencia SPEI','Depósito Bancario','Pago en Tienda de Conveniencia') NOT NULL,
  `estado_pago` enum('Pendiente','En Proceso','Aprobado','Rechazado','Reembolsado','Cancelado') NOT NULL DEFAULT 'Pendiente',
  `foliotransaccion` varchar(50) DEFAULT NULL,
  `fechapago` timestamp NULL DEFAULT current_timestamp(),
  `imagen` char(36) DEFAULT NULL,
  PRIMARY KEY (`idpago`),
  KEY `fkenvio` (`fkenvio`),
  KEY `pagos_imagen_foreign` (`imagen`),
  CONSTRAINT `pagos_ibfk_1` FOREIGN KEY (`fkenvio`) REFERENCES `envios` (`idenvio`),
  CONSTRAINT `pagos_imagen_foreign` FOREIGN KEY (`imagen`) REFERENCES `directus_files` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `pagos`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `pagos` WRITE;
/*!40000 ALTER TABLE `pagos` DISABLE KEYS */;
INSERT INTO `pagos` VALUES
(1,1,250.00,'Tarjeta de Crédito','Aprobado','TXN-902184-BBVA','2026-10-25 09:35:00',NULL),
(2,2,480.50,'Transferencia SPEI','Aprobado','SPEI-849201-STP','2026-10-29 08:20:00',NULL),
(3,3,320.00,'Tarjeta de Débito','Aprobado','TXN-550192-SANT','2026-10-28 14:05:00',NULL),
(4,4,1250.00,'Transferencia SPEI','Aprobado','SPEI-710293-BNMX','2026-10-27 11:25:00',NULL),
(5,5,180.00,'Efectivo','Pendiente','EFEC-PAGO-0051','2026-10-30 08:05:00',NULL),
(6,6,2400.00,'Transferencia SPEI','Aprobado','PAYPAL-938201-MX','2026-10-28 16:50:00',NULL),
(7,7,750.00,'Tarjeta de Crédito','Rechazado','TXN-382910-AMEX','2026-10-29 10:15:00',NULL),
(8,8,390.00,'Efectivo','Pendiente','EFEC-PAGO-0082','2026-10-30 11:05:00',NULL),
(9,9,210.00,'Tarjeta de Débito','Aprobado','TXN-102938-HSBC','2026-10-26 13:05:00',NULL),
(10,10,420.00,'Transferencia SPEI','En Proceso','SPEI-394820-INBU','2026-10-30 13:35:00',NULL);
/*!40000 ALTER TABLE `pagos` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `paquetesdetalle`
--

DROP TABLE IF EXISTS `paquetesdetalle`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `paquetesdetalle` (
  `idpaquete` int(11) NOT NULL AUTO_INCREMENT,
  `fkenvio` int(11) NOT NULL,
  `codigobarras` varchar(50) DEFAULT NULL,
  `largocm` decimal(8,2) NOT NULL,
  `anchocm` decimal(8,2) NOT NULL,
  `altocm` decimal(8,2) NOT NULL,
  `pesokg` decimal(8,2) NOT NULL,
  `descripcion` varchar(200) DEFAULT NULL,
  PRIMARY KEY (`idpaquete`),
  UNIQUE KEY `codigobarras` (`codigobarras`),
  KEY `paquetesdetalle_ibfk_1` (`fkenvio`),
  CONSTRAINT `paquetesdetalle_ibfk_1` FOREIGN KEY (`fkenvio`) REFERENCES `envios` (`idenvio`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `paquetes_medidas_positivas` CHECK (`largocm` > 0 and `anchocm` > 0 and `altocm` > 0),
  CONSTRAINT `paquetes_peso_positivo` CHECK (`pesokg` > 0)
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `paquetesdetalle`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `paquetesdetalle` WRITE;
/*!40000 ALTER TABLE `paquetesdetalle` DISABLE KEYS */;
INSERT INTO `paquetesdetalle` VALUES
(1,1,'PKG-0001-A',40.00,30.00,20.00,3.20,'Caja con laptop y cargador'),
(2,1,'PKG-0001-B',25.00,20.00,15.00,2.30,'Monitor secundario portátil y periféricos'),
(3,2,'PKG-0002-A',60.00,45.00,35.00,18.20,'Caja térmica con insumos perecederos'),
(4,3,'PKG-0003-A',50.00,40.00,30.00,12.00,'Lote de calzado deportivo surtido'),
(5,4,'PKG-0004-A',120.00,80.00,50.00,45.00,'Mueble organizador modular desarmado'),
(6,5,'PKG-0005-A',25.00,20.00,10.00,3.20,'Paquete con resmas de papel y papelería'),
(7,6,'PKG-0006-A',90.00,60.00,45.00,50.00,'Kit de herramientas neumáticas y compresor'),
(8,6,'PKG-0006-B',70.00,50.00,40.00,35.00,'Juego de gatos hidráulicos y soportes'),
(9,7,'PKG-0007-A',55.00,40.00,35.00,25.50,'Refacciones mecánicas y discos de freno'),
(10,8,'PKG-0008-A',45.00,35.00,25.00,8.75,'Bebidas artesanales en caja con separadores'),
(14,16,'7501029384756',30.00,20.00,15.00,2.50,'Caja con equipo electrónico y accesorios'),
(15,19,'DFGHJK',10.00,5.00,10.00,5.00,'dfghjkl');
/*!40000 ALTER TABLE `paquetesdetalle` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `sucursales`
--

DROP TABLE IF EXISTS `sucursales`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `sucursales` (
  `idsucursal` int(11) NOT NULL AUTO_INCREMENT,
  `nombresucursal` varchar(100) NOT NULL,
  `tipo_sucursal` enum('Matriz / Corporativo','Centro de Distribución (CEDIS)','Hub Logístico','Centro de Clasificación','Almacén Regional','Centro de Devoluciones','Sucursal Operativa','Punto de Entrega / Mostrador') NOT NULL DEFAULT 'Sucursal Operativa',
  `telefono` varchar(20) DEFAULT NULL,
  `fkmun` int(11) NOT NULL,
  `direcciontexto` text NOT NULL,
  `activo` tinyint(1) DEFAULT 1,
  PRIMARY KEY (`idsucursal`),
  KEY `fkmun` (`fkmun`),
  CONSTRAINT `sucursales_ibfk_1` FOREIGN KEY (`fkmun`) REFERENCES `municipios` (`idmunicipio`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `sucursales`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `sucursales` WRITE;
/*!40000 ALTER TABLE `sucursales` DISABLE KEYS */;
INSERT INTO `sucursales` VALUES
(1,'Corporativo Central','Matriz / Corporativo','5551234000',10,'Av. Paseo de la Reforma 405, CDMX',1),
(2,'CEDIS Aguascalientes','Centro de Distribución (CEDIS)','4499102030',1,'Parque Industrial San Francisco',1),
(3,'Sucursal Calvillo Centro','Sucursal Operativa','4959560123',2,'Calle Zaragoza 210, Zona Centro',1),
(4,'Hub Logístico Tijuana','Hub Logístico','6646801122',4,'Blvd. Bellas Artes 2030',1),
(5,'Mostrador Mexicali','Punto de Entrega / Mostrador','6865543322',3,'Av. Madero 850, Col. Nueva',1),
(6,'Almacén Regional La Paz','Almacén Regional','6121229988',5,'Carretera al Norte Km 4.5',1),
(7,'Sucursal Campeche Malecón','Sucursal Operativa','9818165544',6,'Av. Justo Sierra Méndez 120',1),
(8,'Centro de Clasificación Chiapas','Centro de Clasificación','9616137788',7,'Libramiento Sur Poniente 4500',1),
(9,'Sucursal Chihuahua Norte','Sucursal Operativa','6144138899',8,'Av. Tecnológico 1502',1),
(10,'CEDIS Frontera Juárez','Centro de Distribución (CEDIS)','6566294400',9,'Av. de las Industrias 310',1);
/*!40000 ALTER TABLE `sucursales` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `tbinventarioalmacen`
--

DROP TABLE IF EXISTS `tbinventarioalmacen`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `tbinventarioalmacen` (
  `idinventario` int(11) NOT NULL AUTO_INCREMENT,
  `fkenvio` int(11) NOT NULL,
  `fksucursal` int(11) NOT NULL,
  `estado_paquete` enum('Recibido','Clasificado','En almacén','Empacado','En tránsito','En reparto','Entregado','Retenido','Devuelto') NOT NULL DEFAULT 'Recibido',
  `fechaingreso` timestamp NULL DEFAULT current_timestamp(),
  `fechasalida` datetime DEFAULT NULL,
  PRIMARY KEY (`idinventario`),
  KEY `fkenvio` (`fkenvio`),
  KEY `fksucursal` (`fksucursal`),
  CONSTRAINT `tbinventarioalmacen_ibfk_1` FOREIGN KEY (`fkenvio`) REFERENCES `envios` (`idenvio`),
  CONSTRAINT `tbinventarioalmacen_ibfk_2` FOREIGN KEY (`fksucursal`) REFERENCES `sucursales` (`idsucursal`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tbinventarioalmacen`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `tbinventarioalmacen` WRITE;
/*!40000 ALTER TABLE `tbinventarioalmacen` DISABLE KEYS */;
INSERT INTO `tbinventarioalmacen` VALUES
(1,1,2,'Entregado','2026-10-25 09:30:00','2026-10-25 11:15:00'),
(2,2,3,'En reparto','2026-10-29 08:15:00','2026-10-29 13:40:00'),
(3,3,4,'En tránsito','2026-10-28 14:00:00',NULL),
(4,4,4,'En almacén','2026-10-27 11:20:00',NULL),
(5,5,5,'Recibido','2026-10-30 08:00:00',NULL),
(6,6,8,'En tránsito','2026-10-28 16:45:00',NULL),
(7,7,7,'Retenido','2026-10-29 10:10:00',NULL),
(8,8,8,'Empacado','2026-10-30 11:00:00',NULL),
(9,9,1,'Entregado','2026-10-26 13:00:00','2026-10-27 08:00:00'),
(10,10,10,'Clasificado','2026-10-30 13:30:00',NULL);
/*!40000 ALTER TABLE `tbinventarioalmacen` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `tbmantenimiento`
--

DROP TABLE IF EXISTS `tbmantenimiento`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `tbmantenimiento` (
  `idmantenimiento` int(11) NOT NULL AUTO_INCREMENT,
  `fkvehiculo` int(11) NOT NULL,
  `tipo_servicio` enum('Preventivo','Correctivo','Afinación','Cambio de Aceite','Frenos','Llantas','Suspensión','Motor','Transmisión','Eléctrico','Hojalatería y Pintura','Verificación Vehicular','Otro') NOT NULL,
  `descripcion` text NOT NULL,
  `tallernombre` varchar(100) DEFAULT NULL,
  `costo` decimal(10,2) NOT NULL,
  `fechaingreso` date NOT NULL,
  `fechasalida` date DEFAULT NULL,
  `kmalservicio` int(11) NOT NULL,
  `imagen` char(36) DEFAULT NULL,
  PRIMARY KEY (`idmantenimiento`),
  KEY `fkvehiculo` (`fkvehiculo`),
  KEY `tbmantenimiento_imagen_foreign` (`imagen`),
  CONSTRAINT `tbmantenimiento_ibfk_1` FOREIGN KEY (`fkvehiculo`) REFERENCES `flotas` (`idvehiculo`),
  CONSTRAINT `tbmantenimiento_imagen_foreign` FOREIGN KEY (`imagen`) REFERENCES `directus_files` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tbmantenimiento`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `tbmantenimiento` WRITE;
/*!40000 ALTER TABLE `tbmantenimiento` DISABLE KEYS */;
INSERT INTO `tbmantenimiento` VALUES
(1,1,'Preventivo','Cambio de aceite sintético 5W-30 y filtro de aire','Taller Mecánico Central',1850.00,'2026-08-10','2026-08-10',40000,NULL),
(2,2,'Frenos','Reemplazo de balatas delanteras y rectificado de discos','Frenos y Balatas El Águila',3200.50,'2026-09-02','2026-09-03',75000,NULL),
(3,3,'Afinación','Afinación mayor completa y cambio de bujías de iridio','Servicio Automotriz del Norte',2900.00,'2026-07-15','2026-07-16',25000,NULL),
(4,4,'Llantas','Rotación, alineación y balanceo de 4 neumáticos','Llantera Frontera',1200.00,'2026-09-20','2026-09-20',12000,NULL),
(5,5,'Correctivo','Reparación de fuga en radiador y purgado de refrigerante','Radiadores y Mangueras Express',4500.00,'2026-10-01','2026-10-04',112000,NULL),
(6,6,'Eléctrico','Diagnóstico por escáner y cambio de alternador','Autoeléctrica Voltio',3800.00,'2026-08-25','2026-08-26',50000,NULL),
(7,7,'Suspensión','Cambio de amortiguadores delanteros y terminales','Suspensiones del Bajío',5600.00,'2026-10-12','2026-10-14',32000,NULL),
(8,8,'Motor','Revisión general de compresión y empaque de punterías','Motores y Rectificaciones Juárez',8200.00,'2026-06-18','2026-06-22',85000,NULL),
(9,9,'Preventivo','Primer servicio de mantenimiento preventivo de agencia','Agencia Hyundai Insurgentes',2400.00,'2026-10-05','2026-10-05',8000,NULL),
(10,10,'Correctivo','Reparación mayor de caja de velocidades manual','Transmisiones del Pacífico',14500.00,'2026-09-11','2026-09-18',140000,NULL);
/*!40000 ALTER TABLE `tbmantenimiento` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Table structure for table `telefonocliente`
--

DROP TABLE IF EXISTS `telefonocliente`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `telefonocliente` (
  `idtelcli` int(11) NOT NULL AUTO_INCREMENT,
  `telefono` varchar(20) NOT NULL,
  `tipo_telefono` enum('Móvil','WhatsApp','Personal','Casa','Oficina','Trabajo','Emergencia','Otro') NOT NULL DEFAULT 'Móvil',
  `fkidcli` int(11) NOT NULL,
  PRIMARY KEY (`idtelcli`),
  KEY `fkidcli` (`fkidcli`),
  CONSTRAINT `telefonocliente_ibfk_1` FOREIGN KEY (`fkidcli`) REFERENCES `clientes` (`idcliente`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `telefonocliente`
--

SET @OLD_AUTOCOMMIT=@@AUTOCOMMIT, @@AUTOCOMMIT=0;
LOCK TABLES `telefonocliente` WRITE;
/*!40000 ALTER TABLE `telefonocliente` DISABLE KEYS */;
INSERT INTO `telefonocliente` VALUES
(1,'5512345678','Móvil',1),
(2,'5587654321','Casa',1),
(3,'3311223344','Móvil',2),
(4,'3399887766','Trabajo',2),
(5,'8115552345','WhatsApp',3),
(6,'9931234567','Móvil',4),
(7,'6649876543','Oficina',5),
(8,'4491112233','Personal',6),
(9,'2288889900','Móvil',7),
(10,'7773334455','Emergencia',8);
/*!40000 ALTER TABLE `telefonocliente` ENABLE KEYS */;
UNLOCK TABLES;
COMMIT;
SET AUTOCOMMIT=@OLD_AUTOCOMMIT;

--
-- Dumping routines for database 'logistica_export'
--
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'STRICT_TRANS_TABLES,ERROR_FOR_DIVISION_BY_ZERO,NO_AUTO_CREATE_USER,NO_ENGINE_SUBSTITUTION' */ ;
/*!50003 DROP PROCEDURE IF EXISTS `sincronizar_estado_envio` */;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_uca1400_ai_ci */ ;
DELIMITER ;;
CREATE DEFINER=`root`@`localhost` PROCEDURE `sincronizar_estado_envio`(IN p_envio INT)
BEGIN
  DECLARE v_estado VARCHAR(100);
  DECLARE v_fecha TIMESTAMP;

  SET v_estado = (SELECT estado FROM historialrastreo WHERE fkenvio = p_envio
                  ORDER BY fechaevento DESC, idhistorial DESC LIMIT 1);
  SET v_fecha  = (SELECT fechaevento FROM historialrastreo WHERE fkenvio = p_envio
                  ORDER BY fechaevento DESC, idhistorial DESC LIMIT 1);

  IF v_estado IS NOT NULL AND NOT EXISTS (
       SELECT 1 FROM envios
        WHERE idenvio = p_envio
          AND estado_actual = v_estado
          AND (v_estado = 'Entregado') = (fechadeentrega IS NOT NULL)) THEN
    UPDATE envios
       SET estado_actual  = v_estado,
           fechadeentrega = IF(v_estado = 'Entregado', COALESCE(fechadeentrega, v_fecha), NULL)
     WHERE idenvio = p_envio;
  END IF;
END
;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*M!100616 SET NOTE_VERBOSITY=@OLD_NOTE_VERBOSITY */;

-- Dump completed
