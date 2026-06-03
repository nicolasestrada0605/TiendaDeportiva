const pool = require('../config/database');

class ReporteService {
  async ventasDiarias() {
    const [rows] = await pool.query(`
      SELECT DATE(fecha) AS dia, COUNT(*) AS total_pedidos, SUM(total) AS total_ventas
      FROM pedidos
      WHERE estado NOT IN ('Cancelado')
        AND DATE(fecha) = CURDATE()
      GROUP BY DATE(fecha)
    `);
    return rows;
  }

  async ventasSemanales() {
    const [rows] = await pool.query(`
      SELECT YEARWEEK(fecha) AS semana, COUNT(*) AS total_pedidos, SUM(total) AS total_ventas
      FROM pedidos
      WHERE estado NOT IN ('Cancelado')
        AND YEARWEEK(fecha) = YEARWEEK(CURDATE())
      GROUP BY YEARWEEK(fecha)
    `);
    return rows;
  }

  async ventasMensuales() {
    const [rows] = await pool.query(`
      SELECT DATE_FORMAT(fecha, '%Y-%m') AS mes, COUNT(*) AS total_pedidos, SUM(total) AS total_ventas
      FROM pedidos
      WHERE estado NOT IN ('Cancelado')
      GROUP BY DATE_FORMAT(fecha, '%Y-%m')
      ORDER BY mes DESC
      LIMIT 12
    `);
    return rows;
  }

  async productosMasVendidos(limit = 10) {
    const [rows] = await pool.query(`
      SELECT pr.id, pr.nombre, SUM(pd.cantidad) AS total_vendido, SUM(pd.cantidad * pd.precio) AS total_ingresos
      FROM pedido_detalle pd
      JOIN productos pr ON pd.producto_id = pr.id
      JOIN pedidos p ON pd.pedido_id = p.id
      WHERE p.estado NOT IN ('Cancelado')
      GROUP BY pr.id, pr.nombre
      ORDER BY total_vendido DESC
      LIMIT ?
    `, [limit]);
    return rows;
  }

  async clientesFrecuentes(limit = 10) {
    const [rows] = await pool.query(`
      SELECT u.id, u.nombre, u.apellido, u.correo, COUNT(p.id) AS total_pedidos, SUM(p.total) AS total_gastado
      FROM usuarios u
      JOIN pedidos p ON u.id = p.cliente_id
      WHERE p.estado NOT IN ('Cancelado')
      GROUP BY u.id, u.nombre, u.apellido, u.correo
      ORDER BY total_pedidos DESC
      LIMIT ?
    `, [limit]);
    return rows;
  }

  async inventarioCritico() {
    const [rows] = await pool.query('SELECT * FROM vista_stock_critico');
    return rows;
  }

  async ingresosTotales() {
    const [rows] = await pool.query(`
      SELECT SUM(total) AS ingresos_totales, COUNT(*) AS total_pedidos
      FROM pedidos
      WHERE estado NOT IN ('Cancelado')
    `);
    return rows[0];
  }
}

module.exports = new ReporteService();
