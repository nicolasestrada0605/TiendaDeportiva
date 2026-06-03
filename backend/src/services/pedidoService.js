const Pedido = require('../models/Pedido');
const Producto = require('../models/Producto');
const Factura = require('../models/Factura');
const Carrito = require('../models/Carrito');
const pool = require('../config/database');
const generateInvoicePDF = require('../utils/generatePDF');
const { sendInvoiceEmail } = require('../utils/sendEmail');

class PedidoService {
  async list(clienteId) {
    return await Pedido.findAll(clienteId);
  }

  async getById(id) {
    const pedido = await Pedido.findById(id);
    if (!pedido) {
      throw Object.assign(new Error('Pedido no encontrado'), { status: 404 });
    }
    return pedido;
  }

  async create(clienteId) {
    const connection = await pool.getConnection();
    try {
      await connection.beginTransaction();

      const { carrito, items } = await Carrito.findByCliente(clienteId);

      if (items.length === 0) {
        throw Object.assign(new Error('El carrito está vacío'), { status: 400 });
      }

      for (const item of items) {
        if (item.stock < item.cantidad) {
          throw Object.assign(
            new Error(`Stock insuficiente para ${item.nombre}`),
            { status: 400 }
          );
        }
      }

      const total = items.reduce((sum, item) => sum + item.cantidad * item.precio, 0);

      const [numeroResult] = await connection.query(
        'CALL sp_generar_numero_pedido(@numero)'
      );
      const [numeroRows] = await connection.query('SELECT @numero AS numero');
      const numero_pedido = numeroRows[0].numero;

      const [pedidoResult] = await connection.query(
        'INSERT INTO pedidos (cliente_id, numero_pedido, total) VALUES (?, ?, ?)',
        [clienteId, numero_pedido, total]
      );
      const pedidoId = pedidoResult.insertId;

      for (const item of items) {
        await connection.query(
          'INSERT INTO pedido_detalle (pedido_id, producto_id, cantidad, precio) VALUES (?, ?, ?, ?)',
          [pedidoId, item.producto_id, item.cantidad, item.precio]
        );

        await connection.query(
          'UPDATE productos SET stock = stock - ? WHERE id = ?',
          [item.cantidad, item.producto_id]
        );
      }

      await connection.query('DELETE FROM carrito_detalle WHERE carrito_id = ?', [carrito.id]);

      const [facturaNumeroResult] = await connection.query(
        'CALL sp_generar_numero_factura(@numFactura)'
      );
      const [facturaNumeroRows] = await connection.query('SELECT @numFactura AS numero');
      const numero_factura = facturaNumeroRows[0].numero;

      const [facturaResult] = await connection.query(
        'INSERT INTO facturas (pedido_id, numero_factura) VALUES (?, ?)',
        [pedidoId, numero_factura]
      );

      await connection.commit();

      const pedido = await Pedido.findById(pedidoId);

      try {
        const factura = await Factura.findByPedido(pedidoId);
        const pdfPath = await generateInvoicePDF(pedido, {
          ...factura,
          numero_factura,
          fecha: new Date(),
        });

        await connection.query(
          'UPDATE facturas SET archivo_pdf = ? WHERE pedido_id = ?',
          [pdfPath, pedidoId]
        );

        await sendInvoiceEmail(
          pedido.correo,
          `Factura de compra #${numero_factura}`,
          `Hola ${pedido.nombre},\n\nGracias por tu compra.\n\nN° Pedido: ${numero_pedido}\nTotal: $${total.toFixed(2)}\n\nAdjunto encontrarás tu factura.`,
          pdfPath
        );
      } catch (error) {
        console.error('Error generando factura:', error.message);
      }

      return pedido;
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }

  async updateStatus(id, estado) {
    const pedido = await Pedido.findById(id);
    if (!pedido) {
      throw Object.assign(new Error('Pedido no encontrado'), { status: 404 });
    }

    await Pedido.updateStatus(id, estado);
    return await Pedido.findById(id);
  }
}

module.exports = new PedidoService();
