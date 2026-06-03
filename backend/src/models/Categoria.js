const pool = require('../config/database');

class Categoria {
  static async findAll() {
    const [rows] = await pool.query('SELECT * FROM categorias ORDER BY nombre');
    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.query('SELECT * FROM categorias WHERE id = ?', [id]);
    return rows[0];
  }

  static async create(data) {
    const { nombre, descripcion } = data;
    const [result] = await pool.query(
      'INSERT INTO categorias (nombre, descripcion) VALUES (?, ?)',
      [nombre, descripcion]
    );
    return { id: result.insertId, nombre, descripcion };
  }

  static async update(id, data) {
    const fields = [];
    const values = [];

    for (const key of ['nombre', 'descripcion']) {
      if (data[key] !== undefined) {
        fields.push(`${key} = ?`);
        values.push(data[key]);
      }
    }

    if (fields.length === 0) return null;

    values.push(id);
    const [result] = await pool.query(
      `UPDATE categorias SET ${fields.join(', ')} WHERE id = ?`,
      values
    );
    return result.affectedRows > 0;
  }

  static async delete(id) {
    const [products] = await pool.query('SELECT COUNT(*) AS count FROM productos WHERE categoria_id = ?', [id]);
    if (products[0].count > 0) {
      throw Object.assign(new Error('No se puede eliminar la categoría porque tiene productos asociados'), { status: 400 });
    }
    const [result] = await pool.query('DELETE FROM categorias WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
}

module.exports = Categoria;
