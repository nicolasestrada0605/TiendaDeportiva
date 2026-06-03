const schemas = {
  create: {
    categoria_id: [{ required: true }, { type: 'number' }],
    nombre: [{ required: true }, { minLength: 2 }, { maxLength: 200 }],
    precio: [{ required: true }, { type: 'number' }, { min: 0 }],
    stock: [{ type: 'number' }, { min: 0 }],
    stock_minimo: [{ type: 'number' }, { min: 0 }],
  },
  update: {
    nombre: [{ minLength: 2 }, { maxLength: 200 }],
    precio: [{ type: 'number' }, { min: 0 }],
    stock: [{ type: 'number' }, { min: 0 }],
    stock_minimo: [{ type: 'number' }, { min: 0 }],
  },
};

module.exports = schemas;
