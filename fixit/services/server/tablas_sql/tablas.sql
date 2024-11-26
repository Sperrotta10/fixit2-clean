CREATE DATABASE fixit;
use fixit;

CREATE TABLE Usuarios (
    ID_Usuario INT PRIMARY KEY AUTO_INCREMENT,
    Nombre VARCHAR(100),
    Apellido VARCHAR(100),
    Email VARCHAR(150) UNIQUE,
    Contraseña VARCHAR(255),
    Telefono VARCHAR(15),
    Direccion VARCHAR(255),
    Rol ENUM('usuario', 'tecnico')
);


CREATE TABLE Tecnicos (
    ID_Tecnico INT PRIMARY KEY AUTO_INCREMENT,
    ID_Usuario INT, -- Foreign key hacia Usuarios
    Especializaciones TEXT,
    Certificaciones TEXT,
    Anos_exp INT,
    FOREIGN KEY (ID_Usuario) REFERENCES Usuarios(ID_Usuario)
);


CREATE TABLE Categoria (
    ID_Categoria INT PRIMARY KEY AUTO_INCREMENT,
    Nombre VARCHAR(100) NOT NULL,
    Descripcion TEXT
);


CREATE TABLE TecnicoCategoria (
    ID_Tecnico INT NOT NULL,
    ID_Categoria INT NOT NULL,
    PRIMARY KEY (ID_Tecnico, ID_Categoria),
    FOREIGN KEY (ID_Tecnico) REFERENCES Tecnicos(ID_Tecnico),
    FOREIGN KEY (ID_Categoria) REFERENCES Categoria(ID_Categoria)
);


CREATE TABLE ExperienciaLaboral (
    ID_Experiencia INT PRIMARY KEY AUTO_INCREMENT,
    ID_Tecnico INT NOT NULL,
    Empresa VARCHAR(150),
    Cargo VARCHAR(100),
    Descripcion TEXT,
    Fecha_inicio DATE,
    Fecha_fin DATE,
    FOREIGN KEY (ID_Tecnico) REFERENCES Tecnicos(ID_Tecnico)
);


CREATE TABLE SolicitudesServicio (
    ID_Request INT PRIMARY KEY AUTO_INCREMENT,
    ID_Usuario INT NOT NULL,
    ID_Tecnico INT,
    Tipo_Servicio VARCHAR(100),
    Tipo_Aparato VARCHAR(100),
    Descripcion_problema TEXT,
    Fecha_solicitud DATETIME NOT NULL,
    Estado_servicio ENUM('pendiente', 'en proceso', 'completado') DEFAULT 'pendiente',
    Hora_servicio TIME,
    Calificaciones INT CHECK (Calificaciones BETWEEN 1 AND 5),
    Estatus_servicio ENUM('abierto', 'cerrado') DEFAULT 'abierto',
    FOREIGN KEY (ID_Usuario) REFERENCES Usuarios(ID_Usuario),
    FOREIGN KEY (ID_Tecnico) REFERENCES Tecnicos(ID_Tecnico)
);


CREATE TABLE Facturas (
    ID_Factura INT PRIMARY KEY AUTO_INCREMENT,
    ID_Request INT NOT NULL,
    Monto DECIMAL(10, 2) NOT NULL,
    Fecha_emision DATETIME NOT NULL,
    FOREIGN KEY (ID_Request) REFERENCES SolicitudesServicio(ID_Request)
);


CREATE TABLE Transacciones (
    ID_Transaccion INT PRIMARY KEY AUTO_INCREMENT,
    ID_Factura INT NOT NULL,
    Monto DECIMAL(10, 2) NOT NULL,
    Metodo_pago ENUM('tarjeta', 'transferencia', 'efectivo') NOT NULL,
    Estado_pago ENUM('pendiente', 'completado', 'fallido') DEFAULT 'pendiente',
    Fecha_transaccion DATETIME NOT NULL,
    FOREIGN KEY (ID_Factura) REFERENCES Facturas(ID_Factura)
);



-- Registrar Usuario
INSERT INTO Usuarios (Nombre, Apellido, Email, Contraseña, Telefono, Direccion, Rol)
VALUES 
    ('Juan', 'Perez', 'juan@gmail.com', '1234', '123456789', 'Calle 123', 'usuario'),
    ('Luis', 'Martinez', 'luis@gmail.com', 'abcd', '987654321', 'Calle 456', 'tecnico');

-- Relacionar el técnico con el usuario Luis:
INSERT INTO Tecnicos (ID_Usuario, Especializaciones, Certificaciones, Anos_exp)
VALUES 
    (2, 'Electricidad, Reparación de electrodomésticos', 'Certificado en electrónica', 5);

-- Categorías:
INSERT INTO Categoria (Nombre, Descripcion)
VALUES 
    ('Electricidad', 'Servicios relacionados con instalaciones y reparaciones eléctricas'),
    ('Reparación de electrodomésticos', 'Reparación de todo tipo de electrodomésticos');

-- Relacionar Técnico con Categorías:
INSERT INTO TecnicoCategoria (ID_Tecnico, ID_Categoria)
VALUES 
    (1, 1), -- Técnico 1 con la categoría Electricidad
    (1, 2); -- Técnico 1 con Reparación de electrodomésticos


INSERT INTO ExperienciaLaboral (ID_Tecnico, Empresa, Cargo, Descripcion, Fecha_inicio, Fecha_fin)
VALUES 
    (1, 'Empresa XYZ', 'Técnico Electricista', 'Reparación de sistemas eléctricos', '2020-01-01', '2023-06-30');


INSERT INTO SolicitudesServicio (ID_Usuario, ID_Tecnico, Tipo_Servicio, Tipo_Aparato, Descripcion_problema, Fecha_solicitud, Estado_servicio, Hora_servicio, Calificaciones)
VALUES 
    (1, 1, 'Reparación', 'Lavadora', 'Lavadora no enciende', NOW(), 'pendiente', '14:00:00', NULL);


INSERT INTO Facturas (ID_Request, Monto, Fecha_emision)
VALUES 
    (1, 100.50, NOW());


INSERT INTO Transacciones (ID_Factura, Monto, Metodo_pago, Estado_pago, Fecha_transaccion)
VALUES 
    (1, 100.50, 'tarjeta', 'completado', NOW());


-- Obtener todas las solicitudes de servicio de un usuario:
SELECT s.ID_Request, s.Tipo_Servicio, s.Descripcion_problema, s.Estado_servicio, t.Nombre AS Tecnico
FROM SolicitudesServicio s
JOIN Tecnicos tec ON s.ID_Tecnico = tec.ID_Tecnico
JOIN Usuarios t ON tec.ID_Usuario = t.ID_Usuario
WHERE s.ID_Usuario = 1;


-- Ver detalles del técnico, sus categorías y experiencia laboral:
SELECT 
    u.Nombre AS Nombre_Tecnico, 
    u.Apellido, 
    t.Especializaciones, 
    c.Nombre AS Categoria, 
    e.Empresa, 
    e.Cargo, 
    e.Descripcion AS Descripcion_Experiencia
FROM Tecnicos t
JOIN Usuarios u ON t.ID_Usuario = u.ID_Usuario
JOIN TecnicoCategoria tc ON t.ID_Tecnico = tc.ID_Tecnico
JOIN Categoria c ON tc.ID_Categoria = c.ID_Categoria
LEFT JOIN ExperienciaLaboral e ON t.ID_Tecnico = e.ID_Tecnico
WHERE t.ID_Tecnico = 1;


-- Obtener el historial de transacciones de un usuario:
SELECT 
    f.ID_Factura, 
    f.Monto AS Monto_Factura, 
    t.Monto AS Monto_Pagado, 
    t.Metodo_pago, 
    t.Estado_pago
FROM Facturas f
JOIN Transacciones t ON f.ID_Factura = t.ID_Factura
WHERE f.ID_Request IN (
    SELECT ID_Request 
    FROM SolicitudesServicio 
    WHERE ID_Usuario = 1
);
