const pool = require('../config/database');

class Auditoria {
  static async create(data) {
    const { usuario_id, accion, tabla_afectada } = data;
    const [result] = await pool.query(
      'INSERT INTO auditoria (usuario_id, accion, tabla_afectada) VALUES (?, ?, ?)',
      [usuario_id || null, accion, tabla_afectada]
    );
    return { id: result.insertId, ...data };
  }

  static async findAll(limit = 100) {
    const [rows] = await pool.query(
      `SELECT a.*, u.nombre, u.apellido
       FROM auditoria a
       LEFT JOIN usuarios u ON a.usuario_id = u.id
       ORDER BY a.fecha DESC
       LIMIT ?`,
      [limit]
    );
    return rows;
  }
}

module.exports = Auditoria;
