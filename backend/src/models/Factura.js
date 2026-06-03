const pool = require('../config/database');

class Factura {
  static async findByPedido(pedidoId) {
    const [rows] = await pool.query('SELECT * FROM facturas WHERE pedido_id = ?', [pedidoId]);
    return rows[0];
  }

  static async create(data) {
    const { pedido_id, numero_factura, archivo_pdf } = data;
    const [result] = await pool.query(
      'INSERT INTO facturas (pedido_id, numero_factura, archivo_pdf) VALUES (?, ?, ?)',
      [pedido_id, numero_factura, archivo_pdf]
    );
    return { id: result.insertId, ...data };
  }
}

module.exports = Factura;
