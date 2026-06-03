const pool = require('../config/database');

class Producto {
  static async findAll(filters = {}) {
    let sql = `
      SELECT p.*, c.nombre AS categoria_nombre
      FROM productos p
      JOIN categorias c ON p.categoria_id = c.id
      WHERE 1=1
    `;
    const values = [];

    if (filters.categoria_id) {
      sql += ' AND p.categoria_id = ?';
      values.push(filters.categoria_id);
    }
    if (filters.estado !== undefined) {
      sql += ' AND p.estado = ?';
      values.push(filters.estado);
    }
    if (filters.precio_min) {
      sql += ' AND p.precio >= ?';
      values.push(filters.precio_min);
    }
    if (filters.precio_max) {
      sql += ' AND p.precio <= ?';
      values.push(filters.precio_max);
    }
    if (filters.talla) {
      sql += ' AND p.talla = ?';
      values.push(filters.talla);
    }
    if (filters.color) {
      sql += ' AND p.color = ?';
      values.push(filters.color);
    }
    if (filters.search) {
      sql += ' AND (p.nombre LIKE ? OR p.descripcion LIKE ?)';
      values.push(`%${filters.search}%`, `%${filters.search}%`);
    }

    sql += ' ORDER BY p.nombre';

    const [rows] = await pool.query(sql, values);
    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.query(
      `SELECT p.*, c.nombre AS categoria_nombre
       FROM productos p
       JOIN categorias c ON p.categoria_id = c.id
       WHERE p.id = ?`,
      [id]
    );
    return rows[0];
  }

  static async create(data) {
    const { categoria_id, nombre, descripcion, precio, stock, stock_minimo, color, talla, imagen } = data;
    const [result] = await pool.query(
      `INSERT INTO productos (categoria_id, nombre, descripcion, precio, stock, stock_minimo, color, talla, imagen)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [categoria_id, nombre, descripcion, precio, stock || 0, stock_minimo || 10, color, talla, imagen]
    );
    return { id: result.insertId, ...data };
  }

  static async update(id, data) {
    const fields = [];
    const values = [];

    const allowed = ['categoria_id', 'nombre', 'descripcion', 'precio', 'stock', 'stock_minimo', 'color', 'talla', 'imagen', 'estado'];
    for (const key of allowed) {
      if (data[key] !== undefined) {
        fields.push(`${key} = ?`);
        values.push(data[key]);
      }
    }

    if (fields.length === 0) return null;

    values.push(id);
    const [result] = await pool.query(
      `UPDATE productos SET ${fields.join(', ')} WHERE id = ?`,
      values
    );
    return result.affectedRows > 0;
  }

  static async delete(id) {
    const [result] = await pool.query('UPDATE productos SET estado = FALSE WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }

  static async updateStock(id, cantidad) {
    const [result] = await pool.query(
      'UPDATE productos SET stock = stock + ? WHERE id = ?',
      [cantidad, id]
    );
    return result.affectedRows > 0;
  }

  static async checkLowStock() {
    const [rows] = await pool.query(
      'SELECT * FROM vista_stock_critico'
    );
    return rows;
  }
}

module.exports = Producto;
