const productoService = require('../services/productoService');

class ProductoController {
  async list(req, res, next) {
    try {
      const productos = await productoService.list(req.query);
      res.json(productos);
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const producto = await productoService.getById(req.params.id);
      res.json(producto);
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const data = { ...req.body };
      if (req.file) {
        data.imagen = req.file.filename;
      }
      const producto = await productoService.create(data);
      res.status(201).json(producto);
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const data = { ...req.body };
      if (req.file) {
        data.imagen = req.file.filename;
      }
      const producto = await productoService.update(req.params.id, data);
      res.json(producto);
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      const result = await productoService.delete(req.params.id);
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async lowStock(req, res, next) {
    try {
      const productos = await productoService.getLowStock();
      res.json(productos);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new ProductoController();
