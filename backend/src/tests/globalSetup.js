const path = require('path');
const dotenv = require('dotenv');
const mysql = require('mysql2/promise');

dotenv.config({ path: path.resolve(__dirname, '../../.env.test') });

const seedSQL = `
TRUNCATE TABLE facturas;
TRUNCATE TABLE pedido_detalle;
TRUNCATE TABLE pedidos;
TRUNCATE TABLE carrito_detalle;
TRUNCATE TABLE carritos;
TRUNCATE TABLE inventario_movimientos;
TRUNCATE TABLE auditoria;
TRUNCATE TABLE productos;
TRUNCATE TABLE categorias;
TRUNCATE TABLE usuarios;

INSERT INTO usuarios (nombre, apellido, correo, password, telefono, rol) VALUES
('Admin', 'Sistema', 'admin@tiendadeportiva.com', '$2b$10$hzxvEN4Dw.Dxc650S17bgO7Dq4Lhf.cmnHYFKIRK1ur6sZqMnbKT6', '3000000000', 'admin');

INSERT INTO categorias (nombre, descripcion) VALUES
('Camisetas', 'Camisetas deportivas para hombre y mujer'),
('Pantalonetas', 'Pantalonetas y shorts deportivos'),
('Zapatos', 'Zapatos y tenis deportivos'),
('Sudaderas', 'Sudaderas y buzos deportivos'),
('Accesorios', 'Accesorios deportivos como gorras, guantes, etc.');

INSERT INTO productos (categoria_id, nombre, descripcion, precio, stock, stock_minimo, color, talla) VALUES
(1, 'Camiseta Deportiva Nike Dri-FIT', 'Camiseta transpirable de alto rendimiento', 89.99, 50, 10, 'Negro', 'M'),
(1, 'Camiseta Deportiva Adidas Own The Run', 'Camiseta ligera para running', 79.99, 40, 10, 'Azul', 'L'),
(2, 'Pantaloneta Nike Flex Stride', 'Short de running con bolsillos', 69.99, 30, 10, 'Gris', 'M'),
(2, 'Pantaloneta Under Armour Launch', 'Short de compresion ligero', 59.99, 35, 10, 'Negro', 'S'),
(3, 'Zapatos Nike Air Zoom Pegasus', 'Zapatos de running con amortiguacion', 129.99, 25, 5, 'Blanco', '42'),
(3, 'Adidas Ultraboost Light', 'Zapatos con tecnologia boost', 149.99, 20, 5, 'Negro', '43'),
(4, 'Sudadera Nike Club Fleece', 'Sudadera con capucha de algodon', 99.99, 45, 10, 'Gris', 'L'),
(4, 'Sudadera Adidas Essentials', 'Sudadera clasica de entrenamiento', 89.99, 40, 10, 'Azul', 'M'),
(5, 'Gorra Nike Heritage', 'Gorra clasica ajustable', 29.99, 100, 20, 'Negro', 'Unica'),
(5, 'Guantes Nike Training', 'Guantes para levantamiento de pesas', 39.99, 60, 15, 'Negro', 'L');
`;

module.exports = async function () {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT, 10) || 3306,
    user: process.env.DB_USER || 'tienda_user',
    password: process.env.DB_PASSWORD || 'tienda_pass',
    database: process.env.DB_NAME || 'tienda_deportiva_test',
    multipleStatements: true,
  });

  try {
    await connection.query('SET FOREIGN_KEY_CHECKS = 0');
    await connection.query(seedSQL);
    await connection.query(`
      CREATE OR REPLACE VIEW vista_stock_critico AS
      SELECT p.id, p.nombre, p.stock, p.stock_minimo, c.nombre AS categoria
      FROM productos p JOIN categorias c ON p.categoria_id = c.id
      WHERE p.estado = TRUE AND p.stock <= p.stock_minimo
    `);
    await connection.query(`
      CREATE OR REPLACE VIEW vista_ventas AS
      SELECT p.id AS pedido_id, p.numero_pedido, p.total, p.fecha,
             u.nombre AS cliente_nombre, u.apellido AS cliente_apellido
      FROM pedidos p JOIN usuarios u ON p.cliente_id = u.id
      WHERE p.estado NOT IN ('Cancelado')
    `);
    await connection.query('SET FOREIGN_KEY_CHECKS = 1');
  } finally {
    await connection.end();
  }
};
