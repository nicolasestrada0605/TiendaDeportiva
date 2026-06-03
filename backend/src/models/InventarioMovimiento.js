const pool = require('../config/database');

class InventarioMovimiento {
  static async findAll(productoId = null) {
    let sql = `
      SELECT im.*, p.nombre AS producto_nombre
      FROM inventario_movimientos im
      JOIN productos p ON im.producto_id = p.id
    `;
    const values = [];

    if (productoId) {
      sql += ' WHERE im.producto_id = ?';
      values.push(productoId);
    }

    sql += ' ORDER BY im.fecha DESC';

    const [rows] = await pool.query(sql, values);
    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.query('SELECT * FROM inventario_movimientos WHERE id = ?', [id]);
    return rows[0];
  }

  static async create(data) {
    const { producto_id, tipo_movimiento, cantidad, observacion } = data;
    const [result] = await pool.query(
      'INSERT INTO inventario_movimientos (producto_id, tipo_movimiento, cantidad, observacion) VALUES (?, ?, ?, ?)',
      [producto_id, tipo_movimiento, cantidad, observacion]
    );
    return { id: result.insertId, ...data };
  }
}

module.exports = InventarioMovimiento;
