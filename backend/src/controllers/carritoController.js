const carritoService = require('../services/carritoService');

class CarritoController {
  async getCart(req, res, next) {
    try {
      const carrito = await carritoService.getCart(req.usuario.id);
      res.json(carrito);
    } catch (error) {
      next(error);
    }
  }

  async addItem(req, res, next) {
    try {
      const { producto_id, cantidad } = req.body;
      const carrito = await carritoService.addItem(req.usuario.id, producto_id, cantidad || 1);
      res.json(carrito);
    } catch (error) {
      next(error);
    }
  }

  async updateItem(req, res, next) {
    try {
      const { cantidad } = req.body;
      const carrito = await carritoService.updateItemQuantity(req.usuario.id, req.params.id, cantidad);
      res.json(carrito);
    } catch (error) {
      next(error);
    }
  }

  async removeItem(req, res, next) {
    try {
      const carrito = await carritoService.removeItem(req.usuario.id, req.params.id);
      res.json(carrito);
    } catch (error) {
      next(error);
    }
  }

  async clear(req, res, next) {
    try {
      const carrito = await carritoService.clearCart(req.usuario.id);
      res.json(carrito);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new CarritoController();
