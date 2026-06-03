-- ============================================
-- SISTEMA DE GESTIÓN PARA TIENDA VIRTUAL DE ROPA DEPORTIVA
-- Script de creación de base de datos
-- ============================================

CREATE DATABASE IF NOT EXISTS tienda_deportiva
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE tienda_deportiva;

-- ============================================
-- TABLA: usuarios
-- ============================================
CREATE TABLE IF NOT EXISTS usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    correo VARCHAR(180) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    telefono VARCHAR(20),
    rol ENUM('admin', 'empleado', 'cliente') NOT NULL DEFAULT 'cliente',
    estado BOOLEAN NOT NULL DEFAULT TRUE,
    reset_token VARCHAR(255),
    reset_expires DATETIME,
    fecha_registro DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_usuarios_correo (correo),
    INDEX idx_usuarios_rol (rol),
    INDEX idx_usuarios_reset_token (reset_token)
) ENGINE=InnoDB;

-- ============================================
-- TABLA: categorias
-- ============================================
CREATE TABLE IF NOT EXISTS categorias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT
) ENGINE=InnoDB;

-- ============================================
-- TABLA: productos
-- ============================================
CREATE TABLE IF NOT EXISTS productos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    categoria_id INT NOT NULL,
    nombre VARCHAR(200) NOT NULL,
    descripcion TEXT,
    precio DECIMAL(10, 2) NOT NULL,
    stock INT NOT NULL DEFAULT 0,
    stock_minimo INT NOT NULL DEFAULT 10,
    color VARCHAR(50),
    talla VARCHAR(20),
    imagen VARCHAR(255),
    estado BOOLEAN NOT NULL DEFAULT TRUE,
    FOREIGN KEY (categoria_id) REFERENCES categorias(id) ON DELETE RESTRICT,
    INDEX idx_productos_categoria (categoria_id),
    INDEX idx_productos_precio (precio),
    INDEX idx_productos_estado (estado)
) ENGINE=InnoDB;

-- ============================================
-- TABLA: inventario_movimientos
-- ============================================
CREATE TABLE IF NOT EXISTS inventario_movimientos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    producto_id INT NOT NULL,
    tipo_movimiento ENUM('entrada', 'salida', 'ajuste') NOT NULL,
    cantidad INT NOT NULL,
    fecha DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    observacion TEXT,
    FOREIGN KEY (producto_id) REFERENCES productos(id) ON DELETE CASCADE,
    INDEX idx_inventario_producto (producto_id),
    INDEX idx_inventario_fecha (fecha)
) ENGINE=InnoDB;

-- ============================================
-- TABLA: carritos
-- ============================================
CREATE TABLE IF NOT EXISTS carritos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    cliente_id INT NOT NULL UNIQUE,
    fecha DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (cliente_id) REFERENCES usuarios(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ============================================
-- TABLA: carrito_detalle
-- ============================================
CREATE TABLE IF NOT EXISTS carrito_detalle (
    id INT AUTO_INCREMENT PRIMARY KEY,
    carrito_id INT NOT NULL,
    producto_id INT NOT NULL,
    cantidad INT NOT NULL DEFAULT 1,
    precio DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (carrito_id) REFERENCES carritos(id) ON DELETE CASCADE,
    FOREIGN KEY (producto_id) REFERENCES productos(id) ON DELETE CASCADE,
    INDEX idx_carrito_detalle_carrito (carrito_id),
    UNIQUE KEY uk_carrito_producto (carrito_id, producto_id)
) ENGINE=InnoDB;

-- ============================================
-- TABLA: pedidos
-- ============================================
CREATE TABLE IF NOT EXISTS pedidos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    cliente_id INT NOT NULL,
    numero_pedido VARCHAR(20) NOT NULL UNIQUE,
    estado ENUM('Pendiente', 'En proceso', 'Enviado', 'Entregado', 'Cancelado') NOT NULL DEFAULT 'Pendiente',
    total DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    fecha DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (cliente_id) REFERENCES usuarios(id) ON DELETE RESTRICT,
    INDEX idx_pedidos_cliente (cliente_id),
    INDEX idx_pedidos_estado (estado),
    INDEX idx_pedidos_fecha (fecha)
) ENGINE=InnoDB;

-- ============================================
-- TABLA: pedido_detalle
-- ============================================
CREATE TABLE IF NOT EXISTS pedido_detalle (
    id INT AUTO_INCREMENT PRIMARY KEY,
    pedido_id INT NOT NULL,
    producto_id INT NOT NULL,
    cantidad INT NOT NULL,
    precio DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (pedido_id) REFERENCES pedidos(id) ON DELETE CASCADE,
    FOREIGN KEY (producto_id) REFERENCES productos(id) ON DELETE RESTRICT,
    INDEX idx_pedido_detalle_pedido (pedido_id)
) ENGINE=InnoDB;

-- ============================================
-- TABLA: facturas
-- ============================================
CREATE TABLE IF NOT EXISTS facturas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    pedido_id INT NOT NULL UNIQUE,
    numero_factura VARCHAR(20) NOT NULL UNIQUE,
    fecha DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    archivo_pdf VARCHAR(255),
    FOREIGN KEY (pedido_id) REFERENCES pedidos(id) ON DELETE CASCADE,
    INDEX idx_facturas_pedido (pedido_id),
    INDEX idx_facturas_fecha (fecha)
) ENGINE=InnoDB;

-- ============================================
-- TABLA: auditoria
-- ============================================
CREATE TABLE IF NOT EXISTS auditoria (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT,
    accion VARCHAR(255) NOT NULL,
    tabla_afectada VARCHAR(100),
    fecha DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE SET NULL,
    INDEX idx_auditoria_usuario (usuario_id),
    INDEX idx_auditoria_fecha (fecha)
) ENGINE=InnoDB;

-- ============================================
-- VISTA: productos con stock crítico
-- ============================================
CREATE OR REPLACE VIEW vista_stock_critico AS
SELECT
    p.id,
    p.nombre,
    p.stock,
    p.stock_minimo,
    c.nombre AS categoria
FROM productos p
JOIN categorias c ON p.categoria_id = c.id
WHERE p.estado = TRUE AND p.stock <= p.stock_minimo;

-- ============================================
-- VISTA: ventas por período
-- ============================================
CREATE OR REPLACE VIEW vista_ventas AS
SELECT
    p.id AS pedido_id,
    p.numero_pedido,
    p.total,
    p.fecha,
    u.nombre AS cliente_nombre,
    u.apellido AS cliente_apellido
FROM pedidos p
JOIN usuarios u ON p.cliente_id = u.id
WHERE p.estado NOT IN ('Cancelado');

-- ============================================
-- TRIGGER: auditoria automática en productos
-- ============================================
DELIMITER //
CREATE TRIGGER trg_auditoria_productos
AFTER INSERT ON productos
FOR EACH ROW
BEGIN
    INSERT INTO auditoria (usuario_id, accion, tabla_afectada)
    VALUES (NULL, CONCAT('INSERT: Producto ', NEW.nombre, ' creado'), 'productos');
END//
DELIMITER ;

-- ============================================
-- PROCEDIMIENTO: generar número de pedido
-- ============================================
DELIMITER //
CREATE PROCEDURE sp_generar_numero_pedido(OUT numero VARCHAR(20))
BEGIN
    DECLARE fecha_actual VARCHAR(8);
    DECLARE consecutivo INT;

    SET fecha_actual = DATE_FORMAT(NOW(), '%Y%m%d');

    SELECT COALESCE(MAX(CAST(SUBSTRING(numero_pedido, 14) AS UNSIGNED)), 0) + 1
    INTO consecutivo
    FROM pedidos
    WHERE numero_pedido LIKE CONCAT('PED-', fecha_actual, '-%');

    SET numero = CONCAT('PED-', fecha_actual, '-', LPAD(consecutivo, 4, '0'));
END//
DELIMITER ;

-- ============================================
-- PROCEDIMIENTO: generar número de factura
-- ============================================
DELIMITER //
CREATE PROCEDURE sp_generar_numero_factura(OUT numero VARCHAR(20))
BEGIN
    DECLARE fecha_actual VARCHAR(8);
    DECLARE consecutivo INT;

    SET fecha_actual = DATE_FORMAT(NOW(), '%Y%m%d');

    SELECT COALESCE(MAX(CAST(SUBSTRING(numero_factura, 14) AS UNSIGNED)), 0) + 1
    INTO consecutivo
    FROM facturas
    WHERE numero_factura LIKE CONCAT('FAC-', fecha_actual, '-%');

    SET numero = CONCAT('FAC-', fecha_actual, '-', LPAD(consecutivo, 4, '0'));
END//
DELIMITER ;

-- ============================================
-- DATOS INICIALES
-- ============================================

-- Admin por defecto (password: admin123)
INSERT INTO usuarios (nombre, apellido, correo, password, telefono, rol)
VALUES ('Admin', 'Sistema', 'admin@tiendadeportiva.com',
        '$2b$10$hzxvEN4Dw.Dxc650S17bgO7Dq4Lhf.cmnHYFKIRK1ur6sZqMnbKT6',
        '3000000000', 'admin');

-- Categorías
INSERT INTO categorias (nombre, descripcion) VALUES
    ('Camisetas', 'Camisetas deportivas para hombre y mujer'),
    ('Pantalonetas', 'Pantalonetas y shorts deportivos'),
    ('Zapatos', 'Zapatos y tenis deportivos'),
    ('Sudaderas', 'Sudaderas y buzos deportivos'),
    ('Accesorios', 'Accesorios deportivos como gorras, guantes, etc.');

-- Productos de ejemplo
INSERT INTO productos (categoria_id, nombre, descripcion, precio, stock, stock_minimo, color, talla) VALUES
    (1, 'Camiseta Deportiva Nike Dri-FIT', 'Camiseta transpirable de alto rendimiento', 89.99, 50, 10, 'Negro', 'M'),
    (1, 'Camiseta Deportiva Adidas Own The Run', 'Camiseta ligera para running', 79.99, 40, 10, 'Azul', 'L'),
    (2, 'Pantaloneta Nike Flex Stride', 'Short de running con bolsillos', 69.99, 30, 10, 'Gris', 'M'),
    (2, 'Pantaloneta Under Armour Launch', 'Short de compresión ligero', 59.99, 35, 10, 'Negro', 'S'),
    (3, 'Zapatos Nike Air Zoom Pegasus', 'Zapatos de running con amortiguación', 129.99, 25, 5, 'Blanco', '42'),
    (3, 'Adidas Ultraboost Light', 'Zapatos con tecnología boost', 149.99, 20, 5, 'Negro', '43'),
    (4, 'Sudadera Nike Club Fleece', 'Sudadera con capucha de algodón', 99.99, 45, 10, 'Gris', 'L'),
    (4, 'Sudadera Adidas Essentials', 'Sudadera clásica de entrenamiento', 89.99, 40, 10, 'Azul', 'M'),
    (5, 'Gorra Nike Heritage', 'Gorra clásica ajustable', 29.99, 100, 20, 'Negro', 'Única'),
    (5, 'Guantes Nike Training', 'Guantes para levantamiento de pesas', 39.99, 60, 15, 'Negro', 'L');
