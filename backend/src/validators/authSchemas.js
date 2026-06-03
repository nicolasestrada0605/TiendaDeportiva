const schemas = {
  register: {
    nombre: [{ required: true }, { minLength: 2 }, { maxLength: 100 }],
    apellido: [{ required: true }, { minLength: 2 }, { maxLength: 100 }],
    correo: [{ required: true }, { type: 'email' }],
    password: [{ required: true }, { minLength: 6 }],
    telefono: [{ maxLength: 20 }],
  },
  login: {
    correo: [{ required: true }, { type: 'email' }],
    password: [{ required: true }],
  },
  changePassword: {
    currentPassword: [{ required: true }],
    newPassword: [{ required: true }, { minLength: 6 }],
  },
  forgotPassword: {
    correo: [{ required: true }, { type: 'email' }],
  },
  resetPassword: {
    token: [{ required: true }],
    password: [{ required: true }, { minLength: 6 }],
  },
};

module.exports = schemas;
