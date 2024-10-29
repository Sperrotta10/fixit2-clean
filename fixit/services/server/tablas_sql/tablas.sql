CREATE DATABASE fixit;
use fixit;

CREATE TABLE register (
	id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(20) NOT NULL,
    telefono VARCHAR(15) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);

CREATE TABLE tecnicos (
    id_tecnico INT AUTO_INCREMENT PRIMARY KEY,
    nombre_tecnico VARCHAR(50) NOT NULL,
    email_tecnico VARCHAR(100) NOT NULL UNIQUE,
    password_tecnico VARCHAR(255) NOT NULL,
    telefono_tecnico VARCHAR(15) NOT NULL,
    cedula_tecnico VARCHAR(20) NOT NULL UNIQUE,
    direccion_tecnico VARCHAR(255) NOT NULL,
    especializaciones TEXT NOT NULL,
    certificaciones TEXT,
    exp_years INT NOT NULL,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);