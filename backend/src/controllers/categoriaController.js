const Categoria = require('../models/Categoria');

class CategoriaController {
  async list(req, res, next) {
    try {
      const categorias = await Categoria.findAll();
      res.json(categorias);
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const categoria = await Categoria.findById(req.params.id);
      if (!categoria) {
        return res.status(404).json({ error: 'Categoría no encontrada' });
      }
      res.json(categoria);
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const categoria = await Categoria.create(req.body);
      res.status(201).json(categoria);
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const updated = await Categoria.update(req.params.id, req.body);
      if (!updated) {
        return res.status(404).json({ error: 'Categoría no encontrada' });
      }
      const categoria = await Categoria.findById(req.params.id);
      res.json(categoria);
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      const deleted = await Categoria.delete(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: 'Categoría no encontrada' });
      }
      res.json({ message: 'Categoría eliminada exitosamente' });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new CategoriaController();
