const Carrito = require('../models/Carrito');
const Producto = require('../models/Producto');

class CarritoService {
  async getCart(clienteId) {
    return await Carrito.findByCliente(clienteId);
  }

  async addItem(clienteId, productoId, cantidad) {
    const producto = await Producto.findById(productoId);
    if (!producto) {
      throw Object.assign(new Error('Producto no encontrado'), { status: 404 });
    }

    if (!producto.estado) {
      throw Object.assign(new Error('Producto no disponible'), { status: 400 });
    }

    if (producto.stock < cantidad) {
      throw Object.assign(new Error('Stock insuficiente'), { status: 400 });
    }

    const { carrito } = await Carrito.findByCliente(clienteId);
    await Carrito.addItem(carrito.id, productoId, cantidad, producto.precio);

    return await Carrito.findByCliente(clienteId);
  }

  async updateItemQuantity(clienteId, itemId, cantidad) {
    if (cantidad < 1) {
      throw Object.assign(new Error('La cantidad debe ser mayor a 0'), { status: 400 });
    }

    await Carrito.updateItemQuantity(itemId, cantidad);
    return await Carrito.findByCliente(clienteId);
  }

  async removeItem(clienteId, itemId) {
    await Carrito.removeItem(itemId);
    return await Carrito.findByCliente(clienteId);
  }

  async clearCart(clienteId) {
    const { carrito } = await Carrito.findByCliente(clienteId);
    await Carrito.clear(carrito.id);
    return await Carrito.findByCliente(clienteId);
  }
}

module.exports = new CarritoService();
