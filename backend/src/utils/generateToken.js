const jwt = require('jsonwebtoken');
const env = require('../config/env');

const generateToken = (usuario) => {
  return jwt.sign(
    {
      id: usuario.id,
      nombre: usuario.nombre,
      apellido: usuario.apellido,
      correo: usuario.correo,
      rol: usuario.rol,
    },
    env.jwt.secret,
    { expiresIn: env.jwt.expiresIn }
  );
};

const generateRefreshToken = (usuario) => {
  return jwt.sign(
    { id: usuario.id },
    env.jwt.secret,
    { expiresIn: env.jwt.refreshExpiresIn }
  );
};

module.exports = { generateToken, generateRefreshToken };
