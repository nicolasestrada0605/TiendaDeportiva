const Usuario = require('../models/Usuario');
const bcrypt = require('bcrypt');

class UsuarioController {
  async list(req, res, next) {
    try {
      const usuarios = await Usuario.findAll();
      res.json(usuarios);
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const usuario = await Usuario.findById(req.params.id);
      if (!usuario) {
        return res.status(404).json({ error: 'Usuario no encontrado' });
      }
      res.json(usuario);
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const existing = await Usuario.findByEmail(req.body.correo);
      if (existing) {
        return res.status(409).json({ error: 'El correo ya está registrado' });
      }
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(req.body.password, salt);
      const usuario = await Usuario.create({ ...req.body, password: hashedPassword });
      res.status(201).json(usuario);
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const data = { ...req.body };
      if (data.password) {
        const salt = await bcrypt.genSalt(10);
        data.password = await bcrypt.hash(data.password, salt);
      }
      const updated = await Usuario.update(req.params.id, data);
      if (!updated) {
        return res.status(404).json({ error: 'Usuario no encontrado' });
      }
      const usuario = await Usuario.findById(req.params.id);
      res.json(usuario);
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      const deleted = await Usuario.delete(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: 'Usuario no encontrado' });
      }
      res.json({ message: 'Usuario desactivado exitosamente' });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new UsuarioController();
