-- Script de base de datos sencillo para la practica
-- Se ejecuta automaticamente la primera vez que arranca el contenedor de MySQL

-- La base de datos "hola_db" ya la crea docker-compose,
-- aqui solo la seleccionamos y creamos la tabla.
USE hola_db;

-- Tabla sencilla de cubos de Rubik
CREATE TABLE IF NOT EXISTS cubos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL,
    tamano VARCHAR(10) NOT NULL,
    dificultad VARCHAR(20) NOT NULL
);

-- Datos de ejemplo
INSERT INTO cubos (nombre, tamano, dificultad) VALUES
    ('Cubo clasico',   '3x3', 'Media'),
    ('Cubo de bolsillo','2x2', 'Facil'),
    ('Cubo del vengador','4x4', 'Dificil'),
    ('Cubo profesor',  '5x5', 'Muy dificil');