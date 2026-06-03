const InventarioMovimiento = require('../models/InventarioMovimiento');
const Producto = require('../models/Producto');

class InventarioService {
  async getMovimientos(productoId) {
    return await InventarioMovimiento.findAll(productoId);
  }

  async registrar(data) {
    const producto = await Producto.findById(data.producto_id);
    if (!producto) {
      throw Object.assign(new Error('Producto no encontrado'), { status: 404 });
    }

    let cantidadAjuste = data.cantidad;
    if (data.tipo_movimiento === 'salida') {
      cantidadAjuste = -Math.abs(data.cantidad);

      if (producto.stock + cantidadAjuste < 0) {
        throw Object.assign(new Error('Stock insuficiente'), { status: 400 });
      }
    }
    if (data.tipo_movimiento === 'entrada') {
      cantidadAjuste = Math.abs(data.cantidad);
    }

    await Producto.updateStock(data.producto_id, cantidadAjuste);
    const movimiento = await InventarioMovimiento.create({
      ...data,
      cantidad: Math.abs(data.cantidad),
    });

    return movimiento;
  }
}

module.exports = new InventarioService();
