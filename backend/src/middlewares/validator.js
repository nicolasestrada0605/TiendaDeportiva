const validate = (schema) => {
  return (req, res, next) => {
    const errors = [];

    for (const [field, rules] of Object.entries(schema)) {
      const value = req.body[field];

      for (const rule of rules) {
        if (rule.required && (value === undefined || value === null || value === '')) {
          errors.push(`${field} es requerido`);
          break;
        }

        if (value !== undefined && value !== null && value !== '') {
          if (rule.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            errors.push(`${field} debe ser un correo válido`);
          }
          if (rule.type === 'number' && isNaN(value)) {
            errors.push(`${field} debe ser un número`);
          }
          if (rule.minLength && value.length < rule.minLength) {
            errors.push(`${field} debe tener al menos ${rule.minLength} caracteres`);
          }
          if (rule.maxLength && value.length > rule.maxLength) {
            errors.push(`${field} debe tener máximo ${rule.maxLength} caracteres`);
          }
          if (rule.min !== undefined && Number(value) < rule.min) {
            errors.push(`${field} debe ser mayor o igual a ${rule.min}`);
          }
          if (rule.max !== undefined && Number(value) > rule.max) {
            errors.push(`${field} debe ser menor o igual a ${rule.max}`);
          }
          if (rule.enum && !rule.enum.includes(value)) {
            errors.push(`${field} debe ser uno de: ${rule.enum.join(', ')}`);
          }
        }
      }
    }

    if (errors.length > 0) {
      return res.status(400).json({ errors });
    }

    next();
  };
};

module.exports = validate;
