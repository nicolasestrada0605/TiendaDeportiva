const path = require('path');
const dotenv = require('dotenv');
const mysql = require('mysql2/promise');

dotenv.config({ path: path.resolve(__dirname, '../../.env.test') });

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
    await connection.query(`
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
    `);
    await connection.query('SET FOREIGN_KEY_CHECKS = 1');
  } finally {
    await connection.end();
  }
};
