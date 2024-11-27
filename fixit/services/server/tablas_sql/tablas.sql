CREATE DATABASE fixit;
use fixit;

CREATE TABLE Usuarios (
    id_usuario INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(100),
    apellido VARCHAR(100),
    email VARCHAR(150) UNIQUE,
    password VARCHAR(255),
    telefono VARCHAR(15),
    direccion VARCHAR(255),
    rol ENUM('usuario', 'tecnico')
);


CREATE TABLE Tecnicos (
    id_tecnico INT PRIMARY KEY AUTO_INCREMENT,
    id_usuario INT, -- Foreign key hacia Usuarios
    especializaciones TEXT,
    certificaciones TEXT,
    years_exp INT,
    FOREIGN KEY (id_usuario) REFERENCES Usuarios(id_usuario)
);


CREATE TABLE Categoria (
    ID_Categoria INT PRIMARY KEY AUTO_INCREMENT,
    Nombre VARCHAR(100) NOT NULL,
    Descripcion TEXT
);


CREATE TABLE TecnicoCategoria (
    id_tecnico INT NOT NULL,
    id_categoria INT NOT NULL,
    PRIMARY KEY (id_tecnico, id_categoria),
    FOREIGN KEY (id_tecnico) REFERENCES Tecnicos(id_tecnico),
    FOREIGN KEY (id_categoria) REFERENCES Categoria(id_categoria)
);


CREATE TABLE ExperienciaLaboral (
    id_experiencia INT PRIMARY KEY AUTO_INCREMENT,
    id_tecnico INT NOT NULL,
    empresa VARCHAR(150),
    cargo VARCHAR(100),
    descripcion TEXT,
    fecha_inicio DATE,
    fecha_fin DATE,
    FOREIGN KEY (id_tecnico) REFERENCES Tecnicos(id_tecnico)
);


CREATE TABLE SolicitudesServicio (
    id_request INT PRIMARY KEY AUTO_INCREMENT,
    id_usuario INT NOT NULL,
    id_tecnico INT,
    tipo_servicio VARCHAR(100),
    tipo_aparato VARCHAR(100),
    descripcion_problema TEXT,
    fecha_solicitud DATETIME NOT NULL,
    estado_servicio ENUM('pendiente', 'en proceso', 'completado') DEFAULT 'pendiente',
    hora_servicio TIME,
    calificaciones INT CHECK (calificaciones BETWEEN 1 AND 5),
    estatus_servicio ENUM('abierto', 'cerrado') DEFAULT 'abierto',
    FOREIGN KEY (id_usuario) REFERENCES Usuarios(id_usuario),
    FOREIGN KEY (id_tecnico) REFERENCES Tecnicos(id_tecnico)
);


CREATE TABLE Facturas (
    id_factura INT PRIMARY KEY AUTO_INCREMENT,
    id_request INT NOT NULL,
    monto DECIMAL(10, 2) NOT NULL,
    fecha_emision DATETIME NOT NULL,
    FOREIGN KEY (id_request) REFERENCES SolicitudesServicio(id_request)
);


CREATE TABLE Transacciones (
    id_transaccion INT PRIMARY KEY AUTO_INCREMENT,
    id_factura INT NOT NULL,
    monto DECIMAL(10, 2) NOT NULL,
    metodo_pago ENUM('tarjeta', 'transferencia', 'efectivo') NOT NULL,
    estado_pago ENUM('pendiente', 'completado', 'fallido') DEFAULT 'pendiente',
    fecha_transaccion DATETIME NOT NULL,
    FOREIGN KEY (id_factura) REFERENCES Facturas(id_factura)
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
    ('Reparación Dispositicos tecnologicos', 'Reparación de todo tipo de dispositivos');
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
