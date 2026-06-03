const schemas = {
  create: {
    producto_id: [{ required: true }, { type: 'number' }],
    tipo_movimiento: [{ required: true }, { enum: ['entrada', 'salida', 'ajuste'] }],
    cantidad: [{ required: true }, { type: 'number' }, { min: 1 }],
  },
};

module.exports = schemas;
