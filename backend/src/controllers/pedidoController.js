const pedidoService = require('../services/pedidoService');

class PedidoController {
  async list(req, res, next) {
    try {
      const pedidos = req.usuario.rol === 'admin'
        ? await pedidoService.list()
        : await pedidoService.list(req.usuario.id);
      res.json(pedidos);
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const pedido = await pedidoService.getById(req.params.id);
      res.json(pedido);
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const pedido = await pedidoService.create(req.usuario.id);
      res.status(201).json(pedido);
    } catch (error) {
      next(error);
    }
  }

  async updateStatus(req, res, next) {
    try {
      const { estado } = req.body;
      const pedido = await pedidoService.updateStatus(req.params.id, estado);
      res.json(pedido);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new PedidoController();
