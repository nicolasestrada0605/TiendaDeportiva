const inventarioService = require('../services/inventarioService');

class InventarioController {
  async list(req, res, next) {
    try {
      const { producto_id } = req.query;
      const movimientos = await inventarioService.getMovimientos(producto_id || null);
      res.json(movimientos);
    } catch (error) {
      next(error);
    }
  }

  async registrar(req, res, next) {
    try {
      const movimiento = await inventarioService.registrar(req.body);
      res.status(201).json(movimiento);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new InventarioController();
