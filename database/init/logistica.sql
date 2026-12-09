use logistica;

-- =====================================================
-- 1. GEOGRAFÍA
-- =====================================================
create table estados(
    idestado      	int auto_increment primary key,
    estadonombre  	varchar(100) not null,
    estadoclave   	char(5) not null,
    activo      	boolean default true,
    unique (estadonombre), 
    unique (estadoclave)
)ENGINE=InnoDB;

create table municipios(
    idmunicipio   	int auto_increment primary key,
    munnombre  		varchar(100) not null,
    munclave   		char(5) not null,
    fkestado      	int not null,
    activo      	boolean default true,
    foreign key (fkestado) references estados(idestado),
    unique (fkestado, munnombre)
)ENGINE=InnoDB;

-- =====================================================
-- 2. CLIENTES Y DIRECCIONES
-- =====================================================
create table clientes (
    idcliente  int auto_increment primary key,
    clinombre  varchar(100) not null,
    cliapepat  varchar(50) not null,
    cliapemat  varchar(50) not null,
    cliemail   varchar(150) not null,
    clirfc     varchar(13), 
    clicurp    varchar(18) not null, 
    activo     boolean default true,
    unique (cliemail),
    unique (clicurp),
    unique (clirfc),
    fecha       timestamp default current_timestamp,
    actufecha   timestamp default current_timestamp on update current_timestamp,
    foto        text null -- foto de perfil (data URL reducida), la sube el cliente desde el portal
)engine=InnoDB;

create table telefonocliente(
    idtelcli       int auto_increment primary key,
    telefono       varchar(20) not null,
    tipo_telefono  enum('Móvil','WhatsApp','Personal','Casa','Oficina','Trabajo','Emergencia','Otro') not null default 'Móvil', -- Sustituye teltipo
    fkidcli        int not null,
    foreign key (fkidcli) references clientes(idcliente)
)engine=InnoDB;

create table direccioncliente(
    iddircliente  int auto_increment primary key,
    fkcli         int not null,
    tipo_domicilio enum('Casa','Departamento','Casa de Descanso','Oficina','Trabajo','Local Comercial','Bodega','Fiscal','Otro') not null default 'Casa', -- Sustituye alias
    calle         varchar(150) not null, 
    numex         varchar(20) not null,
    numint        varchar(20),
    colonia       varchar(150) not null, -- Sustituye tabla colonias
    codigopostal  varchar(10) not null,  -- Sustituye tabla colonias
    fkmunicipio   int not null,
    referencias   text not null, 
    foreign key (fkcli) references clientes(idcliente),
    foreign key (fkmunicipio) references municipios(idmunicipio)
)engine=InnoDB;

-- =====================================================
-- 3. FLOTILLA Y PERSONAL
-- =====================================================
create table flotas (
    idvehiculo          int auto_increment primary key,
    VIN                 varchar(17) not null unique,
    placa               varchar(7) not null unique,
    marca               varchar(50) not null, -- Sustituye marcavehiculo
    modelo              year not null,
    kmactual            int default 0,
    tipo_vehiculo       enum('Motocicleta de Reparto','Automóvil de Reparto','Pick-up Ligera','Pick-up Mediana','Van de Carga','Camión Ligero (3.5 Ton)','Camión Refrigerado (3.5 Ton)','Camión Rabón','Camión Torton','Tractocamión (Tráiler)') not null, -- Sustituye tipodevehiculo
    capacidadkg         int not null,
    estado_flota        varchar(100) not null, -- Sustituye estadoflota
    imagen              char(36) null, -- UUID de directus_files (campo/relación se configuran en Directus)
    fechaactualizada   timestamp default current_timestamp on update current_timestamp
)engine=InnoDB;

create table choferes (
    idchofer   			int auto_increment primary key,
    nombrechofer    	varchar(100) not null,
    apellidopat   		varchar(100) not null,
    apellidomat 		varchar(100) not null,
    numlicencia 		varchar(20) not null unique,
    vigencialicencia 	date not null,
    activo      		boolean default true,
    imagen      		char(36) null -- Foto del chofer o licencia (directus_files)
)engine=InnoDB;

-- Relación muchos a muchos (manual 14): vehículos que puede manejar cada chofer.
-- En Directus: campo alias choferes.vehiculos (M2M) con unión choferes_flotas,
-- junction fields choferes_id / flotas_id y Deselect Action = Delete.
create table choferes_flotas (
    id           int auto_increment primary key,
    choferes_id  int,
    flotas_id    int,
    foreign key (choferes_id) references choferes(idchofer) on delete cascade,
    foreign key (flotas_id) references flotas(idvehiculo) on delete cascade
)engine=InnoDB;

-- =====================================================
-- 4. LOGÍSTICA Y RASTREO
-- =====================================================
create table envios (
    idenvio            int auto_increment primary key,
    numeroguia         varchar(10) not null unique, 
    fkcliente          int not null,
    fkdireccionorigen  int not null,
    fkdirecciondestino int not null,
    categoria_paquete  enum('Electrónica y Computación','Ropa y Calzado','Alimentos y Bebidas','Hogar y Muebles','Farmacia y Salud','Herramientas y Ferretería','Automotriz y Refacciones','Deportes y Aire Libre','Papelería y Oficina','Documentos','Juguetes y Bebés','Otros') not null, -- Sustituye categoria
    tipo_cuidado       enum('Estándar / Sin Cuidados Especiales','Frágil - Manejo Delicado','Mantener en Refrigeración (2°C a 8°C)','Congelación (-18°C o menor)','Mantener en Lugar Seco / Proteger de Humedad','Proteger de la Luz Solar Directa','Material Peligroso / Inflamable','Este Lado Hacia Arriba') not null default 'Estándar / Sin Cuidados Especiales', -- Sustituye tipodecuidado
    estado_actual      enum('Pendiente de Preparación','Empacado','Listo para Recolección',
        'En Centro de Distribución','En Tránsito','En Ruta de Entrega',
        'Intento Fallido de Entrega','Entregado','Devuelto','Cancelado') not null default 'Pendiente de Preparación', -- Sustituye estadosdeenvio
    fkvehiculo         int, 
    fkchofer           int, 
    costoenvio         decimal(10,2) not null,
    fechadeenvio       datetime default current_timestamp,
    fechadeentrega     datetime, 
    imagen             char(36) null, -- Comprobante de entrega (directus_files)
    foreign key (fkcliente) references clientes(idcliente),
    foreign key (fkdireccionorigen) references direccioncliente(iddircliente),
    foreign key (fkdirecciondestino) references direccioncliente(iddircliente),
    foreign key (fkvehiculo) references flotas(idvehiculo),
    foreign key (fkchofer) references choferes(idchofer)
)engine=InnoDB;

-- =====================================================
-- 5. SUCURSALES / CEDIS
-- =====================================================
create table sucursales(
    idsucursal     int auto_increment primary key,
    nombresucursal varchar(100) not null,
    tipo_sucursal  enum('Matriz / Corporativo','Centro de Distribución (CEDIS)','Hub Logístico','Centro de Clasificación','Almacén Regional','Centro de Devoluciones','Sucursal Operativa','Punto de Entrega / Mostrador') not null default 'Sucursal Operativa', -- Sustituye tiposucursal
    telefono       varchar(20),
    fkmun          int not null,
    direcciontexto text not null,
    activo         boolean default true,
    foreign key (fkmun) references municipios(idmunicipio)
)engine=InnoDB;

-- Bitácora de movimientos del envío. El último evento define envios.estado_actual
-- (lo sincronizan los triggers del final del archivo).
create table historialrastreo (
    idhistorial    int auto_increment primary key,
    fkenvio        int not null,
    estado         enum('Pendiente de Preparación','Empacado','Listo para Recolección',
        'En Centro de Distribución','En Tránsito','En Ruta de Entrega',
        'Intento Fallido de Entrega','Entregado','Devuelto','Cancelado') not null,
    fksucursal     int null,           -- sucursal donde ocurrió (si aplica)
    ubicacion      varchar(150) null,  -- punto fuera de sucursal: carretera, domicilio...
    comentarios    text,
    fechaevento    timestamp not null default current_timestamp,
    index idx_historial_envio_fecha (fkenvio, fechaevento),
    foreign key (fkenvio) references envios(idenvio) on delete cascade,
    foreign key (fksucursal) references sucursales(idsucursal) on delete set null
)engine=InnoDB;

create table tbinventarioalmacen(
    idinventario    int auto_increment primary key,
    fkenvio         int not null,
    fksucursal      int not null,
    estado_paquete  enum('Recibido','Clasificado','En almacén','Empacado','En tránsito','En reparto','Entregado','Retenido','Devuelto') not null default 'Recibido', -- Sustituye estadopaquete
    fechaingreso    timestamp default current_timestamp,
    fechasalida     datetime,
    foreign key (fkenvio) references envios(idenvio),
    foreign key (fksucursal) references sucursales(idsucursal)
)engine=InnoDB;

-- =====================================================
-- 6. DETALLE MULTI-PAQUETE
-- =====================================================
create table paquetesdetalle (
    idpaquete      int auto_increment primary key,
    fkenvio        int not null,
    codigobarras   varchar(50) unique, 
    largocm        decimal(8,2) not null,
    anchocm        decimal(8,2) not null,
    altocm         decimal(8,2) not null,
    pesokg         decimal(8,2) not null,
    descripcion    varchar(200),
    -- Manual 19: el envío es el encabezado y sus paquetes los renglones (alias O2M envios.paquetes).
    constraint paquetes_medidas_positivas check (largocm > 0 and anchocm > 0 and altocm > 0),
    constraint paquetes_peso_positivo check (pesokg > 0),
    foreign key (fkenvio) references envios(idenvio) on delete cascade on update cascade
)engine=InnoDB;

-- =====================================================
-- 7. MANTENIMIENTO DE FLOTA
-- =====================================================
create table tbmantenimiento (
    idmantenimiento int auto_increment primary key,
    fkvehiculo     int not null,
    tipo_servicio  enum('Preventivo','Correctivo','Afinación','Cambio de Aceite','Frenos','Llantas','Suspensión','Motor','Transmisión','Eléctrico','Hojalatería y Pintura','Verificación Vehicular','Otro') not null, -- Sustituye tiposdeservicios
    descripcion    text not null,
    tallernombre   varchar(100),
    costo          decimal(10,2) not null,
    fechaingreso   date not null,
    fechasalida    date,
    kmalservicio   int not null,
    imagen         char(36) null, -- Factura del taller (directus_files)
    foreign key (fkvehiculo) references flotas(idvehiculo)
)engine=InnoDB;

-- =====================================================
-- 8. INCIDENCIAS (Soporte y Operaciones)
-- =====================================================
create table incidencias(
    idincidencia       int auto_increment primary key,
    fkenvio            int, 
    fkvehiculo         int, 
    fkchofer           int,
    tipo_incidencia    enum('Retraso en la Entrega','Destinatario Ausente','Dirección Incorrecta','Rechazo del Destinatario','Paquete Dañado','Paquete Extraviado','Robo','Avería del Vehículo','Accidente Vial','Clima Adverso','Otro') not null, -- Sustituye tipoincidencia
    nivel_gravedad     enum('Baja','Media','Alta','Crítica') not null default 'Media',  -- Sustituye gravedad
    estado_incidencia  enum('Abierta','En Investigación','En Proceso','Resuelta','Cerrada') not null default 'Abierta',  -- Sustituye estadoincidencia
    descripcion        text not null,
    fechareporte       timestamp default current_timestamp,
    imagen             char(36) null, -- Foto de evidencia (directus_files)
    foreign key (fkenvio) references envios(idenvio),
    foreign key (fkvehiculo) references flotas(idvehiculo),
    foreign key (fkchofer) references choferes(idchofer)
)engine=InnoDB;

-- =====================================================
-- 9. PAGOS Y COBRANZA
-- =====================================================
create table pagos(
    idpago           int auto_increment primary key,
    fkenvio          int not null,
    monto            decimal(10,2) not null,
    metodo_pago      enum('Efectivo','Tarjeta de Crédito','Tarjeta de Débito','Transferencia SPEI','Depósito Bancario','Pago en Tienda de Conveniencia') not null, -- Sustituye metodopago
    estado_pago      enum('Pendiente','En Proceso','Aprobado','Rechazado','Reembolsado','Cancelado') not null default 'Pendiente', -- Sustituye estadopago
    foliotransaccion varchar(50),
    fechapago        timestamp default current_timestamp,
    imagen           char(36) null, -- Comprobante de pago (directus_files)
    foreign key (fkenvio) references envios(idenvio)
)engine=InnoDB;

-- =====================================================
-- INSERCIONES DE DATOS (Mismos datos, adaptados al nuevo esquema)
-- =====================================================

INSERT INTO estados (estadonombre, estadoclave, activo) VALUES
('Aguascalientes', 'AGS', true),
('Baja California', 'BC', true),
('Baja California Sur', 'BCS', true),
('Campeche', 'CAMP', true),
('Chiapas', 'CHIS', true),
('Chihuahua', 'CHIH', true),
('Ciudad de México', 'CDMX', true),
('Coahuila', 'COAH', true),
('Colima', 'COL', true),
('Durango', 'DGO', true);

INSERT INTO municipios (munnombre, munclave, fkestado, activo) VALUES
('Aguascalientes', 'AGS01', 1, true),
('Calvillo', 'AGS03', 1, true),
('Mexicali', 'BC002', 2, true),
('Tijuana', 'BC004', 2, true),
('La Paz', 'BCS03', 3, true),
('Campeche', 'CAM02', 4, true),
('Tuxtla Gutiérrez', 'CHP10', 5, true),
('Chihuahua', 'CHH19', 6, true),
('Juárez', 'CHH37', 6, true),
('Cuauhtémoc', 'CDX15', 7, true);

INSERT INTO clientes (clinombre, cliapepat, cliapemat, cliemail, clirfc, clicurp, activo) VALUES
('Juan', 'Hernández', 'López', 'juan.hernandez@example.com', 'HELJ8506151A1', 'HELJ850615HMCRPN01', true),
('María', 'García', 'Martínez', 'maria.garcia@example.com', 'GAMM9002202B2', 'GAMM900220MMCRTL02', true),
('Carlos', 'Rodríguez', 'Pérez', 'carlos.rodriguez@example.com', 'ROPC7811053C3', 'ROPC781105HMCRRN03', true),
('Ana', 'González', 'Sánchez', 'ana.gonzalez@example.com', 'GOSA9208124D4', 'GOSA920812MMCSNN04', true),
('Luis', 'Ramírez', 'Torres', 'luis.ramirez@example.com', 'RATL8804035E5', 'RATL880403HMCRMR05', true),
('Laura', 'Flores', 'Díaz', 'laura.flores@example.com', 'FODL9512256F6', 'FODL951225MMCLRN06', true),
('José', 'Morales', 'Vargas', 'jose.morales@example.com', 'MOVJ8307197G7', 'MOVJ830719HMCRRS07', true),
('Sofía', 'Castillo', 'Mendoza', 'sofia.castillo@example.com', 'CAMS9703308H8', 'CAMS970330MMCSDF08', true),
('Miguel', 'Jiménez', 'Ortiz', 'miguel.jimenez@example.com', 'JIOM8109149I9', 'JIOM810914HMCMNZ09', true),
('Elena', 'Silva', 'Castro', 'elena.silva@example.com', 'SICE9401080J0', 'SICE940108MMCLTN10', true);

INSERT INTO telefonocliente (telefono, tipo_telefono, fkidcli) VALUES
('5512345678', 'Móvil', 1),
('5587654321', 'Casa', 1),
('3311223344', 'Móvil', 2),
('3399887766', 'Trabajo', 2),
('8115552345', 'WhatsApp', 3),
('9931234567', 'Móvil', 4),
('6649876543', 'Oficina', 5),
('4491112233', 'Personal', 6),
('2288889900', 'Móvil', 7),
('7773334455', 'Emergencia', 8);

INSERT INTO direccioncliente (fkcli, tipo_domicilio, calle, numex, numint, colonia, codigopostal, fkmunicipio, referencias) VALUES
(1, 'Casa', 'Av. Francisco I. Madero', '124', NULL, 'Centro', '20000', 1, 'Entre calle Morelos y Zaragoza, portón negro'),
(1, 'Oficina', 'República de Brasil', '450', 'Piso 3', 'Las Américas', '20230', 1, 'Frente al parque principal, edificio de cristal'),
(2, 'Casa', 'Ignacio Allende', '88', 'Int 2', 'San Cayetano', '20010', 2, 'A un costado de la panadería El Globo'),
(3, 'Trabajo', 'Paseo de los Héroes', '1020', 'Oficina 4B', 'Zona Urbana Río Tijuana', '22010', 4, 'Torre ejecutiva, acceso por estacionamiento subterráneo'),
(4, 'Casa de Descanso', 'Paseo Costero', '512', NULL, 'Playas de Tijuana', '22500', 4, 'Casa blanca con palmeras frente al malecón'),
(5, 'Fiscal', 'Av. Álvaro Obregón', '300', 'Despacho 1', 'Nueva', '21100', 3, 'Edificio comercial frente a la glorieta'),
(6, 'Casa', 'Calle 5 de Mayo', '77', NULL, 'El Esterito', '23020', 5, 'Portón verde con timbre visible'),
(7, 'Bodega', 'Calle 10', '1504', 'Bodega C', 'San Román', '24040', 6, 'Junto a la gasolinera, cortina metálica gris'),
(8, 'Casa', 'Boulevard Belisario Domínguez', '890', 'Apto 12', 'Las Terrazas', '29000', 7, 'Conjunto residencial con caseta de vigilancia'),
(9, 'Oficina', 'Calle Colima', '245', 'Depto 402', 'Roma Norte', '06700', 10, 'Fachada de ladrillo rojo, entre Tonalá y Monterrey');

INSERT INTO flotas (VIN, placa, modelo, kmactual, marca, tipo_vehiculo, capacidadkg, estado_flota) VALUES
('3N1AB7AP8KL102938', 'ABC1234', 2021, 45200, 'Nissan', 'Automóvil de Reparto', 450, 'Disponible'),
('1G1BE5SM4H7182940', 'XYZ5678', 2020, 78150, 'General Motors', 'Pick-up Ligera', 800, 'En Ruta'),
('3VW2K7AJ5EM583920', 'JKM9012', 2022, 28400, 'Volkswagen', 'Automóvil de Reparto', 400, 'Disponible'),
('4T1B11HK2NU492019', 'LMN3456', 2023, 14200, 'Toyota', 'Automóvil de Reparto', 550, 'Asignado'),
('1FTFW1ED4MFA82910', 'PQR7890', 2019, 115600, 'Ford', 'Pick-up Mediana', 1200, 'En Mantenimiento Preventivo'),
('1HGCR2F83HA294019', 'RST2345', 2021, 52300, 'Honda', 'Automóvil de Reparto', 450, 'En Ruta'),
('JM1BN1M48H1829304', 'UVW6789', 2022, 33100, 'Mazda', 'Automóvil de Reparto', 400, 'En Taller Mecánico'),
('3KPF24AD8LE294018', 'BCD0123', 2020, 89450, 'Kia', 'Automóvil de Reparto', 550, 'Fuera de Servicio'),
('KMHD84LF9JU392018', 'EFG4567', 2024, 8500, 'Hyundai', 'Van de Carga', 950, 'Disponible'),
('3C4PDCAB8KT294019', 'HIJ8901', 2018, 142300, 'Stellantis', 'Camión Ligero (3.5 Ton)', 3500, 'En Espera de Refacciones');

INSERT INTO choferes (nombrechofer, apellidopat, apellidomat, numlicencia, vigencialicencia, activo) VALUES
('Roberto', 'Mendoza', 'Solis', 'LIC-FED-782910', '2027-05-15', true),
('Fernando', 'Gómez', 'Alvarado', 'LIC-FED-849201', '2028-02-20', true),
('Jorge', 'Navarro', 'Rios', 'LIC-EST-192834', '2026-11-30', true),
('Ricardo', 'Paredes', 'Domínguez', 'LIC-FED-930182', '2027-09-10', true),
('Héctor', 'Villanueva', 'Cruz', 'LIC-FED-482019', '2028-06-18', true),
('Manuel', 'Estrada', 'Peña', 'LIC-EST-573920', '2026-12-05', true),
('Alejandro', 'Rosas', 'Gutiérrez', 'LIC-FED-610293', '2027-03-25', true),
('Gabriel', 'Salazar', 'Mejía', 'LIC-FED-394820', '2028-10-14', true),
('Arturo', 'Montes', 'Campos', 'LIC-EST-829104', '2027-08-01', true),
('Javier', 'Becerra', 'Lara', 'LIC-FED-750192', '2028-01-22', true);

INSERT INTO envios (
    numeroguia, fkcliente, fkdireccionorigen, fkdirecciondestino,
    categoria_paquete, tipo_cuidado, estado_actual, fkvehiculo, fkchofer,
    costoenvio, fechadeenvio, fechadeentrega
) VALUES
('GUIA000001', 1, 1, 2, 'Electrónica y Computación', 'Frágil - Manejo Delicado', 'Entregado', 1, 1, 250.00, '2026-10-25 09:30:00', '2026-10-25 15:45:00'),
('GUIA000002', 2, 3, 1, 'Alimentos y Bebidas', 'Mantener en Refrigeración (2°C a 8°C)', 'En Ruta de Entrega', 2, 2, 480.50, '2026-10-29 08:15:00', NULL),
('GUIA000003', 3, 4, 5, 'Ropa y Calzado', 'Estándar / Sin Cuidados Especiales', 'En Tránsito', 3, 3, 320.00, '2026-10-28 14:00:00', NULL),
('GUIA000004', 4, 5, 4, 'Hogar y Muebles', 'Proteger de la Luz Solar Directa', 'En Centro de Distribución', 4, 4, 1250.00, '2026-10-27 11:20:00', NULL),
('GUIA000005', 5, 6, 3, 'Papelería y Oficina', 'Estándar / Sin Cuidados Especiales', 'Pendiente de Preparación', NULL, NULL, 180.00, '2026-10-30 08:00:00', NULL),
('GUIA000006', 6, 7, 2, 'Herramientas y Ferretería', 'Mantener en Lugar Seco / Proteger de Humedad', 'En Tránsito', 5, 5, 2400.00, '2026-10-28 16:45:00', NULL),
('GUIA000007', 7, 8, 6, 'Automotriz y Refacciones', 'Material Peligroso / Inflamable', 'Intento Fallido de Entrega', 6, 6, 750.00, '2026-10-29 10:10:00', NULL),
('GUIA000008', 8, 9, 7, 'Alimentos y Bebidas', 'Congelación (-18°C o menor)', 'Empacado', NULL, NULL, 390.00, '2026-10-30 11:00:00', NULL),
('GUIA000009', 9, 10, 1, 'Farmacia y Salud', 'Frágil - Manejo Delicado', 'Entregado', 7, 7, 210.00, '2026-10-26 13:00:00', '2026-10-27 09:30:00'),
('GUIA000010', 10, 1, 10, 'Deportes y Aire Libre', 'Estándar / Sin Cuidados Especiales', 'Listo para Recolección', 9, 8, 420.00, '2026-10-30 13:30:00', NULL);

INSERT INTO sucursales (nombresucursal, tipo_sucursal, telefono, fkmun, direcciontexto, activo) VALUES
('Corporativo Central', 'Matriz / Corporativo', '5551234000', 10, 'Av. Paseo de la Reforma 405, CDMX', true),
('CEDIS Aguascalientes', 'Centro de Distribución (CEDIS)', '4499102030', 1, 'Parque Industrial San Francisco', true),
('Sucursal Calvillo Centro', 'Sucursal Operativa', '4959560123', 2, 'Calle Zaragoza 210, Zona Centro', true),
('Hub Logístico Tijuana', 'Hub Logístico', '6646801122', 4, 'Blvd. Bellas Artes 2030', true),
('Mostrador Mexicali', 'Punto de Entrega / Mostrador', '6865543322', 3, 'Av. Madero 850, Col. Nueva', true),
('Almacén Regional La Paz', 'Almacén Regional', '6121229988', 5, 'Carretera al Norte Km 4.5', true),
('Sucursal Campeche Malecón', 'Sucursal Operativa', '9818165544', 6, 'Av. Justo Sierra Méndez 120', true),
('Centro de Clasificación Chiapas', 'Centro de Clasificación', '9616137788', 7, 'Libramiento Sur Poniente 4500', true),
('Sucursal Chihuahua Norte', 'Sucursal Operativa', '6144138899', 8, 'Av. Tecnológico 1502', true),
('CEDIS Frontera Juárez', 'Centro de Distribución (CEDIS)', '6566294400', 9, 'Av. de las Industrias 310', true);

INSERT INTO historialrastreo (fkenvio, estado, fksucursal, ubicacion, comentarios, fechaevento) VALUES
(1, 'Empacado', 2, 'CEDIS Aguascalientes Central', 'Paquete sellado e inspeccionado con etiqueta de frágil', '2026-10-25 09:30:00'),
(1, 'En Ruta de Entrega', NULL, 'Aguascalientes, Zona Centro', 'Unidad en tránsito con chofer asignado', '2026-10-25 11:15:00'),
(1, 'Entregado', NULL, 'Aguascalientes, Av. Francisco I. Madero', 'Entregado exitosamente a recepción con firma de recibido', '2026-10-25 15:45:00'),
(2, 'Listo para Recolección', 3, 'Sucursal Calvillo', 'En espera de abordaje al vehículo de ruta foránea', '2026-10-29 08:15:00'),
(2, 'En Ruta de Entrega', NULL, 'Aguascalientes, Zona Norte', 'Carga en camioneta refrigerada', '2026-10-29 13:40:00'),
(3, 'En Tránsito', NULL, 'Autopista Tijuana - Mexicali km 45', 'Tránsito regular sin demoras climáticas', '2026-10-28 14:00:00'),
(4, 'En Centro de Distribución', 4, 'CEDIS Tijuana Otay', 'Descargado en andén 4 para reclasificación', '2026-10-27 11:20:00'),
(5, 'Pendiente de Preparación', NULL, 'Mexicali', 'Envío registrado, en espera de preparación', '2026-10-30 08:00:00'),
(6, 'En Tránsito', NULL, 'Carretera Federal Tuxtla - Campeche', 'Transporte de carga pesada en trayecto programado', '2026-10-28 16:45:00'),
(7, 'Intento Fallido de Entrega', NULL, 'Calle 10, Bodega C, Campeche', 'Destinatario ausente en horario de entrega comercial', '2026-10-29 10:10:00'),
(8, 'Empacado', 8, 'Tuxtla Gutiérrez', 'Paquete empacado y etiquetado', '2026-10-30 11:00:00'),
(9, 'Entregado', NULL, 'CDMX, Calle Colima, Roma Norte', 'Recibido en caseta por personal de seguridad autorizado', '2026-10-27 09:30:00'),
(10, 'Listo para Recolección', 2, 'Aguascalientes', 'Listo para que la unidad lo recoja', '2026-10-30 13:30:00');

INSERT INTO tbinventarioalmacen (fkenvio, fksucursal, estado_paquete, fechaingreso, fechasalida) VALUES
(1, 2, 'Entregado', '2026-10-25 09:30:00', '2026-10-25 11:15:00'),
(2, 3, 'En reparto', '2026-10-29 08:15:00', '2026-10-29 13:40:00'),
(3, 4, 'En tránsito', '2026-10-28 14:00:00', NULL),
(4, 4, 'En almacén', '2026-10-27 11:20:00', NULL),
(5, 5, 'Recibido', '2026-10-30 08:00:00', NULL),
(6, 8, 'En tránsito', '2026-10-28 16:45:00', NULL),
(7, 7, 'Retenido', '2026-10-29 10:10:00', NULL),
(8, 8, 'Empacado', '2026-10-30 11:00:00', NULL),
(9, 1, 'Entregado', '2026-10-26 13:00:00', '2026-10-27 08:00:00'),
(10, 10, 'Clasificado', '2026-10-30 13:30:00', NULL);

INSERT INTO paquetesdetalle (fkenvio, codigobarras, largocm, anchocm, altocm, pesokg, descripcion) VALUES
(1, 'PKG-0001-A', 40.00, 30.00, 20.00, 3.20, 'Caja con laptop y cargador'),
(1, 'PKG-0001-B', 25.00, 20.00, 15.00, 2.30, 'Monitor secundario portátil y periféricos'),
(2, 'PKG-0002-A', 60.00, 45.00, 35.00, 18.20, 'Caja térmica con insumos perecederos'),
(3, 'PKG-0003-A', 50.00, 40.00, 30.00, 12.00, 'Lote de calzado deportivo surtido'),
(4, 'PKG-0004-A', 120.00, 80.00, 50.00, 45.00, 'Mueble organizador modular desarmado'),
(5, 'PKG-0005-A', 25.00, 20.00, 10.00, 3.20, 'Paquete con resmas de papel y papelería'),
(6, 'PKG-0006-A', 90.00, 60.00, 45.00, 50.00, 'Kit de herramientas neumáticas y compresor'),
(6, 'PKG-0006-B', 70.00, 50.00, 40.00, 35.00, 'Juego de gatos hidráulicos y soportes'),
(7, 'PKG-0007-A', 55.00, 40.00, 35.00, 25.50, 'Refacciones mecánicas y discos de freno'),
(8, 'PKG-0008-A', 45.00, 35.00, 25.00, 8.75, 'Bebidas artesanales en caja con separadores');

INSERT INTO tbmantenimiento (
    fkvehiculo, tipo_servicio, descripcion, tallernombre, costo, fechaingreso, fechasalida, kmalservicio
) VALUES
(1, 'Preventivo', 'Cambio de aceite sintético 5W-30 y filtro de aire', 'Taller Mecánico Central', 1850.00, '2026-08-10', '2026-08-10', 40000),
(2, 'Frenos', 'Reemplazo de balatas delanteras y rectificado de discos', 'Frenos y Balatas El Águila', 3200.50, '2026-09-02', '2026-09-03', 75000),
(3, 'Afinación', 'Afinación mayor completa y cambio de bujías de iridio', 'Servicio Automotriz del Norte', 2900.00, '2026-07-15', '2026-07-16', 25000),
(4, 'Llantas', 'Rotación, alineación y balanceo de 4 neumáticos', 'Llantera Frontera', 1200.00, '2026-09-20', '2026-09-20', 12000),
(5, 'Correctivo', 'Reparación de fuga en radiador y purgado de refrigerante', 'Radiadores y Mangueras Express', 4500.00, '2026-10-01', '2026-10-04', 112000),
(6, 'Eléctrico', 'Diagnóstico por escáner y cambio de alternador', 'Autoeléctrica Voltio', 3800.00, '2026-08-25', '2026-08-26', 50000),
(7, 'Suspensión', 'Cambio de amortiguadores delanteros y terminales', 'Suspensiones del Bajío', 5600.00, '2026-10-12', '2026-10-14', 32000),
(8, 'Motor', 'Revisión general de compresión y empaque de punterías', 'Motores y Rectificaciones Juárez', 8200.00, '2026-06-18', '2026-06-22', 85000),
(9, 'Preventivo', 'Primer servicio de mantenimiento preventivo de agencia', 'Agencia Hyundai Insurgentes', 2400.00, '2026-10-05', '2026-10-05', 8000),
(10, 'Correctivo', 'Reparación mayor de caja de velocidades manual', 'Transmisiones del Pacífico', 14500.00, '2026-09-11', '2026-09-18', 140000);

INSERT INTO incidencias (
    fkenvio, fkvehiculo, fkchofer, tipo_incidencia, nivel_gravedad, estado_incidencia, descripcion, fechareporte
) VALUES
(1, 1, 1, 'Retraso en la Entrega', 'Baja', 'Cerrada', 'Retraso de 40 minutos en entrega por congestionamiento vehicular en autopista', '2026-10-25 12:30:00'),
(NULL, 5, 5, 'Avería del Vehículo', 'Alta', 'Resuelta', 'Falla en manguera de radiador con fuga de anticongelante en carretera foránea', '2026-10-01 10:15:00'),
(3, 3, 3, 'Paquete Dañado', 'Media', 'Resuelta', 'Empaque exterior rasgado durante maniobra de estiba; contenido sin afectación', '2026-10-28 15:20:00'),
(7, 6, 6, 'Rechazo del Destinatario', 'Media', 'En Proceso', 'Cliente rechazó paquete alegando horario fuera del convenido', '2026-10-29 11:00:00'),
(NULL, 7, NULL, 'Accidente Vial', 'Media', 'Resuelta', 'Impacto menor por alcance en estacionamiento de CEDIS; faro delantero roto', '2026-10-12 08:45:00'),
(4, NULL, NULL, 'Paquete Extraviado', 'Crítica', 'En Investigación', 'Caja no localizada en andén 4 de transbordo en revisión de inventario', '2026-10-27 12:00:00'),
(2, 2, 2, 'Clima Adverso', 'Alta', 'Resuelta', 'Paso cerrado en tramo carretero por deslave derivado de fuertes lluvias', '2026-10-29 09:30:00'),
(5, NULL, NULL, 'Paquete Dañado', 'Media', 'En Proceso', 'Derrame accidental de líquido sobre empaque secundario en almacén', '2026-10-30 08:45:00'),
(NULL, 10, NULL, 'Avería del Vehículo', 'Alta', 'Cerrada', 'Bloqueo preventivo de transmisión manual reportado antes de iniciar ruta', '2026-09-11 07:10:00'),
(8, NULL, NULL, 'Dirección Incorrecta', 'Baja', 'Abierta', 'Número exterior de destino inexistente en comprobante de envío', '2026-10-30 11:40:00');

INSERT INTO pagos (
    fkenvio, monto, metodo_pago, estado_pago, foliotransaccion, fechapago
) VALUES
(1, 250.00, 'Tarjeta de Crédito', 'Aprobado', 'TXN-902184-BBVA', '2026-10-25 09:35:00'),
(2, 480.50, 'Transferencia SPEI', 'Aprobado', 'SPEI-849201-STP', '2026-10-29 08:20:00'),
(3, 320.00, 'Tarjeta de Débito', 'Aprobado', 'TXN-550192-SANT', '2026-10-28 14:05:00'),
(4, 1250.00, 'Transferencia SPEI', 'Aprobado', 'SPEI-710293-BNMX', '2026-10-27 11:25:00'),
(5, 180.00, 'Efectivo', 'Pendiente', 'EFEC-PAGO-0051', '2026-10-30 08:05:00'),
(6, 2400.00, 'Transferencia SPEI', 'Aprobado', 'PAYPAL-938201-MX', '2026-10-28 16:50:00'),
(7, 750.00, 'Tarjeta de Crédito', 'Rechazado', 'TXN-382910-AMEX', '2026-10-29 10:15:00'),
(8, 390.00, 'Efectivo', 'Pendiente', 'EFEC-PAGO-0082', '2026-10-30 11:05:00'),
(9, 210.00, 'Tarjeta de Débito', 'Aprobado', 'TXN-102938-HSBC', '2026-10-26 13:05:00'),
(10, 420.00, 'Transferencia SPEI', 'En Proceso', 'SPEI-394820-INBU', '2026-10-30 13:35:00');
-- =====================================================
-- MANUAL 17: CAMPOS DE FORMULARIO (práctica independiente)
-- En Directus se configuran las interfaces, cast-json/cast-boolean,
-- date-created en fecha_creacion y la relación M2O origen -> origenes_ejemplo.
-- =====================================================
create table origenes_ejemplo (
    id      int unsigned auto_increment primary key,
    codigo  varchar(30) not null unique,
    nombre  varchar(100) not null
)engine=InnoDB;

create table ejemplos_campos (
    id               int unsigned auto_increment primary key,
    nombre           varchar(100) not null,
    correo           varchar(100) not null,
    telefono         varchar(20) null,
    sitio_web        varchar(100) null,
    descripcion      text null,
    edad             int null,
    monto            decimal(10,2) not null,
    tipo             enum('curso','taller') not null,
    modalidad        enum('presencial','en_linea') not null,
    tecnologias      json not null,
    canales          json not null,
    acepta_terminos  boolean not null default false,
    recibir_avisos   boolean not null default false,
    prioridad        int not null default 3,
    fecha_evento     date null,
    hora_evento      time null,
    estado           enum('pendiente','confirmado','cancelado') not null default 'pendiente',
    origen           int unsigned not null,
    fecha_envio      timestamp not null,
    fecha_creacion   timestamp null,
    foreign key (origen) references origenes_ejemplo(id) on delete restrict
)engine=InnoDB;

INSERT INTO origenes_ejemplo (codigo, nombre) VALUES
('app_ionic', 'Aplicación Ionic'),
('importacion', 'Importación');

-- =====================================================
-- SINCRONIZACIÓN ENVÍO <-> HISTORIAL DE RASTREO
-- =====================================================
DROP TRIGGER IF EXISTS trg_historial_ai;
DROP TRIGGER IF EXISTS trg_historial_au;
DROP TRIGGER IF EXISTS trg_historial_ad;
DROP TRIGGER IF EXISTS trg_envios_bi;
DROP TRIGGER IF EXISTS trg_envios_bu;
DROP TRIGGER IF EXISTS trg_envios_ai;
DROP TRIGGER IF EXISTS trg_envios_au;
DROP PROCEDURE IF EXISTS sincronizar_estado_envio;

DELIMITER //

-- Copia el último evento del historial al envío (estado y fecha de entrega).
-- Solo escribe si hay diferencias, así no choca cuando el evento lo generó el propio envío.
CREATE PROCEDURE sincronizar_estado_envio(IN p_envio INT)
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
END//

CREATE TRIGGER trg_historial_ai AFTER INSERT ON historialrastreo FOR EACH ROW
BEGIN
  CALL sincronizar_estado_envio(NEW.fkenvio);
END//

CREATE TRIGGER trg_historial_au AFTER UPDATE ON historialrastreo FOR EACH ROW
BEGIN
  CALL sincronizar_estado_envio(NEW.fkenvio);
  IF OLD.fkenvio <> NEW.fkenvio THEN
    CALL sincronizar_estado_envio(OLD.fkenvio);
  END IF;
END//

CREATE TRIGGER trg_historial_ad AFTER DELETE ON historialrastreo FOR EACH ROW
BEGIN
  CALL sincronizar_estado_envio(OLD.fkenvio);
END//

-- Fecha de entrega coherente cuando el estado se cambia desde el envío.
CREATE TRIGGER trg_envios_bi BEFORE INSERT ON envios FOR EACH ROW
BEGIN
  IF NEW.estado_actual = 'Entregado' THEN
    SET NEW.fechadeentrega = COALESCE(NEW.fechadeentrega, NOW());
  ELSE
    SET NEW.fechadeentrega = NULL;
  END IF;
END//

CREATE TRIGGER trg_envios_bu BEFORE UPDATE ON envios FOR EACH ROW
BEGIN
  IF NEW.estado_actual = 'Entregado' THEN
    SET NEW.fechadeentrega = COALESCE(NEW.fechadeentrega, NOW());
  ELSE
    SET NEW.fechadeentrega = NULL;
  END IF;
END//

-- Todo envío nuevo nace con su primer evento (en la ciudad de origen).
CREATE TRIGGER trg_envios_ai AFTER INSERT ON envios FOR EACH ROW
BEGIN
  INSERT INTO historialrastreo (fkenvio, estado, ubicacion, comentarios, fechaevento)
  SELECT NEW.idenvio, NEW.estado_actual, m.munnombre, 'Envío registrado',
         COALESCE(NEW.fechadeenvio, NOW())
    FROM direccioncliente d
    LEFT JOIN municipios m ON m.idmunicipio = d.fkmunicipio
   WHERE d.iddircliente = NEW.fkdireccionorigen;
END//

-- Si el admin cambia el estado desde el envío, queda registrado en el historial.
CREATE TRIGGER trg_envios_au AFTER UPDATE ON envios FOR EACH ROW
BEGIN
  IF NOT (OLD.estado_actual <=> NEW.estado_actual) AND NOT (NEW.estado_actual <=> (
        SELECT estado FROM historialrastreo WHERE fkenvio = NEW.idenvio
         ORDER BY fechaevento DESC, idhistorial DESC LIMIT 1)) THEN
    INSERT INTO historialrastreo (fkenvio, estado, comentarios, fechaevento)
    VALUES (NEW.idenvio, NEW.estado_actual, 'Estado actualizado por administración', NOW());
  END IF;
END//

DELIMITER ;
