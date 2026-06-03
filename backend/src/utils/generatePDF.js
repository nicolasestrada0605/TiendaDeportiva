const PDFDocument = require('pdfkit');
const path = require('path');
const fs = require('fs');

const generateInvoicePDF = (pedido, factura) => {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ margin: 50 });
    const invoiceDir = path.join(__dirname, '../../uploads/invoices');

    if (!fs.existsSync(invoiceDir)) {
      fs.mkdirSync(invoiceDir, { recursive: true });
    }

    const fileName = `factura-${factura.numero_factura}.pdf`;
    const filePath = path.join(invoiceDir, fileName);
    const stream = fs.createWriteStream(filePath);

    doc.pipe(stream);

    const logoPath = path.join(__dirname, '../../uploads/logo.png');
    if (fs.existsSync(logoPath)) {
      doc.image(logoPath, 50, 45, { width: 100 });
    }

    doc.fontSize(20).text('Tienda Deportiva', 170, 50);
    doc.fontSize(10).text('Ropa deportiva de alta calidad', 170, 75);
    doc.moveDown();

    doc.fontSize(16).text('FACTURA', { align: 'center' });
    doc.moveDown();

    const invoiceY = doc.y;
    doc.fontSize(10);
    doc.text(`N° Factura: ${factura.numero_factura}`, { align: 'right' });
    doc.text(`Fecha: ${new Date(factura.fecha).toLocaleDateString('es-CO')}`, { align: 'right' });
    doc.moveDown();

    doc.text(`Cliente: ${pedido.nombre} ${pedido.apellido}`);
    doc.text(`Correo: ${pedido.correo}`);
    doc.text(`Teléfono: ${pedido.telefono || 'N/A'}`);
    doc.moveDown();

    doc.text(`N° Pedido: ${pedido.numero_pedido}`);
    doc.moveDown(2);

    const tableTop = doc.y;
    doc.fontSize(11).font('Helvetica-Bold');
    doc.text('Producto', 50, tableTop, { width: 200 });
    doc.text('Cantidad', 280, tableTop, { width: 80, align: 'center' });
    doc.text('Precio', 360, tableTop, { width: 100, align: 'right' });
    doc.text('Subtotal', 460, tableTop, { width: 100, align: 'right' });

    doc.fontSize(10).font('Helvetica');
    let y = tableTop + 20;

    for (const item of pedido.detalles) {
      doc.text(item.nombre, 50, y, { width: 200 });
      doc.text(String(item.cantidad), 280, y, { width: 80, align: 'center' });
      doc.text(`$${Number(item.precio).toFixed(2)}`, 360, y, { width: 100, align: 'right' });
      doc.text(`$${(item.cantidad * item.precio).toFixed(2)}`, 460, y, { width: 100, align: 'right' });
      y += 20;
    }

    const subtotal = pedido.detalles.reduce((sum, item) => sum + item.cantidad * item.precio, 0);
    const iva = subtotal * 0.19;
    const total = subtotal + iva;

    y += 10;
    doc.moveTo(350, y).lineTo(560, y).stroke();
    y += 10;

    doc.text('Subtotal:', 350, y, { width: 110, align: 'right' });
    doc.text(`$${subtotal.toFixed(2)}`, 460, y, { width: 100, align: 'right' });
    y += 20;

    doc.text('IVA (19%):', 350, y, { width: 110, align: 'right' });
    doc.text(`$${iva.toFixed(2)}`, 460, y, { width: 100, align: 'right' });
    y += 20;

    doc.font('Helvetica-Bold').fontSize(12);
    doc.text('TOTAL:', 350, y, { width: 110, align: 'right' });
    doc.text(`$${total.toFixed(2)}`, 460, y, { width: 100, align: 'right' });

    doc.fontSize(8).font('Helvetica');
    doc.text('Gracias por su compra', 50, 700, { align: 'center' });

    doc.end();

    stream.on('finish', () => resolve(filePath));
    stream.on('error', reject);
  });
};

module.exports = generateInvoicePDF;
