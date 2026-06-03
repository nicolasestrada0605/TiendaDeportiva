const pool = require('../config/database');

class Pedido {
  static async findAll(clienteId = null) {
    let sql = `
      SELECT p.*, u.nombre, u.apellido
      FROM pedidos p
      JOIN usuarios u ON p.cliente_id = u.id
    `;
    const values = [];

    if (clienteId) {
      sql += ' WHERE p.cliente_id = ?';
      values.push(clienteId);
    }

    sql += ' ORDER BY p.fecha DESC';

    const [rows] = await pool.query(sql, values);
    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.query(
      `SELECT p.*, u.nombre, u.apellido, u.correo, u.telefono
       FROM pedidos p
       JOIN usuarios u ON p.cliente_id = u.id
       WHERE p.id = ?`,
      [id]
    );
    if (rows.length === 0) return null;

    const [detalles] = await pool.query(
      `SELECT pd.*, pr.nombre, pr.imagen
       FROM pedido_detalle pd
       JOIN productos pr ON pd.producto_id = pr.id
       WHERE pd.pedido_id = ?`,
      [id]
    );

    return { ...rows[0], detalles };
  }

  static async create(data) {
    const { cliente_id, numero_pedido, total } = data;
    const [result] = await pool.query(
      'INSERT INTO pedidos (cliente_id, numero_pedido, total) VALUES (?, ?, ?)',
      [cliente_id, numero_pedido, total]
    );
    return { id: result.insertId, ...data };
  }

  static async addDetail(pedidoId, productoId, cantidad, precio) {
    const [result] = await pool.query(
      'INSERT INTO pedido_detalle (pedido_id, producto_id, cantidad, precio) VALUES (?, ?, ?, ?)',
      [pedidoId, productoId, cantidad, precio]
    );
    return result.insertId;
  }

  static async updateStatus(id, estado) {
    const [result] = await pool.query('UPDATE pedidos SET estado = ? WHERE id = ?', [estado, id]);
    return result.affectedRows > 0;
  }
}

module.exports = Pedido;
