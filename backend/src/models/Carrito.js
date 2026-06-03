const pool = require('../config/database');

class Carrito {
  static async findByCliente(clienteId) {
    let [carrito] = await pool.query(
      'SELECT * FROM carritos WHERE cliente_id = ?',
      [clienteId]
    );

    if (carrito.length === 0) {
      const [result] = await pool.query(
        'INSERT INTO carritos (cliente_id) VALUES (?)',
        [clienteId]
      );
      carrito = [{ id: result.insertId, cliente_id: clienteId }];
    }

    const [items] = await pool.query(
      `SELECT cd.id, cd.producto_id, cd.cantidad, cd.precio,
              p.nombre, p.imagen, p.stock
       FROM carrito_detalle cd
       JOIN productos p ON cd.producto_id = p.id
       WHERE cd.carrito_id = ?`,
      [carrito[0].id]
    );

    return { carrito: carrito[0], items };
  }

  static async addItem(carritoId, productoId, cantidad, precio) {
    const [existing] = await pool.query(
      'SELECT * FROM carrito_detalle WHERE carrito_id = ? AND producto_id = ?',
      [carritoId, productoId]
    );

    if (existing.length > 0) {
      await pool.query(
        'UPDATE carrito_detalle SET cantidad = cantidad + ? WHERE id = ?',
        [cantidad, existing[0].id]
      );
      return existing[0].id;
    }

    const [result] = await pool.query(
      'INSERT INTO carrito_detalle (carrito_id, producto_id, cantidad, precio) VALUES (?, ?, ?, ?)',
      [carritoId, productoId, cantidad, precio]
    );
    return result.insertId;
  }

  static async updateItemQuantity(id, cantidad) {
    const [result] = await pool.query(
      'UPDATE carrito_detalle SET cantidad = ? WHERE id = ?',
      [cantidad, id]
    );
    return result.affectedRows > 0;
  }

  static async removeItem(id) {
    const [result] = await pool.query('DELETE FROM carrito_detalle WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }

  static async clear(carritoId) {
    const [result] = await pool.query('DELETE FROM carrito_detalle WHERE carrito_id = ?', [carritoId]);
    return result.affectedRows > 0;
  }
}

module.exports = Carrito;
