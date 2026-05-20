-- ============================================================
-- database.sql – Sistema de Clientes
-- CIB302 – Taller de Plataformas Web – Semana 9
-- ============================================================
-- Importar con: mysql -u root -p < database.sql
-- ============================================================

CREATE DATABASE IF NOT EXISTS sistema_clientes
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE sistema_clientes;

CREATE TABLE IF NOT EXISTS cliente (
    id_cliente INT          AUTO_INCREMENT PRIMARY KEY COMMENT 'Identificador único del cliente',
    nombre     VARCHAR(100) NOT NULL                   COMMENT 'Nombre completo del cliente',
    email      VARCHAR(100) NOT NULL UNIQUE             COMMENT 'Correo electrónico único',
    telefono   VARCHAR(20)  NOT NULL                   COMMENT 'Número de teléfono de contacto',
    created_at DATETIME     DEFAULT CURRENT_TIMESTAMP  COMMENT 'Fecha y hora de registro'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Datos de prueba (IGNORE evita error si ya existen)
INSERT IGNORE INTO cliente (nombre, email, telefono) VALUES
    ('Ana González',   'ana.gonzalez@correo.cl',   '+56912345678'),
    ('Luis Martínez',  'luis.martinez@correo.cl',  '+56923456789'),
    ('Carla Soto',     'carla.soto@gmail.com',     '+56934567890');
