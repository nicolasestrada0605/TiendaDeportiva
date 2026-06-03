const Producto = require('../models/Producto');

class ProductoService {
  async list(filters) {
    return await Producto.findAll(filters);
  }

  async getById(id) {
    const producto = await Producto.findById(id);
    if (!producto) {
      throw Object.assign(new Error('Producto no encontrado'), { status: 404 });
    }
    return producto;
  }

  async create(data) {
    return await Producto.create(data);
  }

  async update(id, data) {
    const producto = await Producto.findById(id);
    if (!producto) {
      throw Object.assign(new Error('Producto no encontrado'), { status: 404 });
    }
    await Producto.update(id, data);
    return await Producto.findById(id);
  }

  async delete(id) {
    const producto = await Producto.findById(id);
    if (!producto) {
      throw Object.assign(new Error('Producto no encontrado'), { status: 404 });
    }
    await Producto.delete(id);
    return { message: 'Producto desactivado exitosamente' };
  }

  async getLowStock() {
    return await Producto.checkLowStock();
  }
}

module.exports = new ProductoService();
