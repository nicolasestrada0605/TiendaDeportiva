const schemas = {
  updateStatus: {
    estado: [{ required: true }, { enum: ['Pendiente', 'En proceso', 'Enviado', 'Entregado', 'Cancelado'] }],
  },
};

module.exports = schemas;
