const pool = require('../config/database');

class Usuario {
  static async findAll() {
    const [rows] = await pool.query(
      'SELECT id, nombre, apellido, correo, telefono, rol, estado, fecha_registro FROM usuarios'
    );
    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.query(
      'SELECT id, nombre, apellido, correo, telefono, rol, estado, fecha_registro FROM usuarios WHERE id = ?',
      [id]
    );
    return rows[0];
  }

  static async findByEmail(correo) {
    const [rows] = await pool.query('SELECT * FROM usuarios WHERE correo = ?', [correo]);
    return rows[0];
  }

  static async create(data) {
    const { nombre, apellido, correo, password, telefono, rol } = data;
    const [result] = await pool.query(
      'INSERT INTO usuarios (nombre, apellido, correo, password, telefono, rol) VALUES (?, ?, ?, ?, ?, ?)',
      [nombre, apellido, correo, password, telefono, rol || 'cliente']
    );
    return { id: result.insertId, nombre, apellido, correo, telefono, rol: rol || 'cliente' };
  }

  static async update(id, data) {
    const fields = [];
    const values = [];

    for (const key of ['nombre', 'apellido', 'correo', 'telefono', 'rol', 'estado', 'reset_token', 'reset_expires']) {
      if (data[key] !== undefined) {
        fields.push(`${key} = ?`);
        values.push(data[key]);
      }
    }

    if (data.password) {
      fields.push('password = ?');
      values.push(data.password);
    }

    if (fields.length === 0) return null;

    values.push(id);
    const [result] = await pool.query(
      `UPDATE usuarios SET ${fields.join(', ')} WHERE id = ?`,
      values
    );
    return result.affectedRows > 0;
  }

  static async delete(id) {
    const [result] = await pool.query('UPDATE usuarios SET estado = FALSE WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
}

module.exports = Usuario;
