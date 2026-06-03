const bcrypt = require('bcrypt');
const crypto = require('crypto');
const Usuario = require('../models/Usuario');
const { generateToken, generateRefreshToken } = require('../utils/generateToken');
const { sendEmail } = require('../utils/sendEmail');

class AuthService {
  async register(data) {
    const existing = await Usuario.findByEmail(data.correo);
    if (existing) {
      throw Object.assign(new Error('El correo ya está registrado'), { status: 409 });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(data.password, salt);

    const usuario = await Usuario.create({
      ...data,
      password: hashedPassword,
    });

    const token = generateToken(usuario);
    const refreshToken = generateRefreshToken(usuario);

    return { usuario, token, refreshToken };
  }

  async login(correo, password) {
    const usuario = await Usuario.findByEmail(correo);
    if (!usuario) {
      throw Object.assign(new Error('Credenciales inválidas'), { status: 401 });
    }

    if (!usuario.estado) {
      throw Object.assign(new Error('Cuenta desactivada'), { status: 403 });
    }

    const isMatch = await bcrypt.compare(password, usuario.password);
    if (!isMatch) {
      throw Object.assign(new Error('Credenciales inválidas'), { status: 401 });
    }

    const token = generateToken(usuario);
    const refreshToken = generateRefreshToken(usuario);

    const { password: _, ...usuarioSinPassword } = usuario;
    return { usuario: usuarioSinPassword, token, refreshToken };
  }

  async refreshToken(usuarioId) {
    const usuario = await Usuario.findById(usuarioId);
    if (!usuario) {
      throw Object.assign(new Error('Usuario no encontrado'), { status: 404 });
    }

    const token = generateToken(usuario);
    const refreshToken = generateRefreshToken(usuario);

    return { token, refreshToken };
  }

  async changePassword(usuarioId, currentPassword, newPassword) {
    const usuario = await Usuario.findById(usuarioId);
    if (!usuario) {
      throw Object.assign(new Error('Usuario no encontrado'), { status: 404 });
    }

    const fullUser = await Usuario.findByEmail(usuario.correo);
    const isMatch = await bcrypt.compare(currentPassword, fullUser.password);
    if (!isMatch) {
      throw Object.assign(new Error('Contraseña actual incorrecta'), { status: 400 });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);
    await Usuario.update(usuarioId, { password: hashedPassword });

    return { message: 'Contraseña actualizada exitosamente' };
  }

  async forgotPassword(correo) {
    const usuario = await Usuario.findByEmail(correo);
    if (!usuario) {
      return { message: 'Si el correo existe, recibirás un enlace de recuperación' };
    }

    const resetToken = crypto.randomBytes(32).toString('hex');
    const resetExpires = new Date(Date.now() + 3600000);

    await Usuario.update(usuario.id, {
      reset_token: resetToken,
      reset_expires: resetExpires,
    });

    await sendEmail(
      correo,
      'Recuperación de contraseña - Tienda Deportiva',
      `Hola ${usuario.nombre},\n\nUsa este token para restablecer tu contraseña: ${resetToken}\n\nEste token expira en 1 hora.\n\nSi no solicitaste este cambio, ignora este mensaje.`
    );

    return { message: 'Si el correo existe, recibirás un enlace de recuperación' };
  }

  async resetPassword(token, newPassword) {
    const pool = require('../config/database');
    const [rows] = await pool.query(
      'SELECT * FROM usuarios WHERE reset_token = ? AND reset_expires > NOW()',
      [token]
    );

    if (rows.length === 0) {
      throw Object.assign(new Error('Token inválido o expirado'), { status: 400 });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    await pool.query(
      'UPDATE usuarios SET password = ?, reset_token = NULL, reset_expires = NULL WHERE id = ?',
      [hashedPassword, rows[0].id]
    );

    return { message: 'Contraseña restablecida exitosamente' };
  }
}

module.exports = new AuthService();
