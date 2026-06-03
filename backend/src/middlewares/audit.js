const Auditoria = require('../models/Auditoria');

const audit = (accion, tablaAfectada) => {
  return (req, res, next) => {
    const originalJson = res.json.bind(res);

    res.json = function (body) {
      if (res.statusCode < 400) {
        Auditoria.create({
          usuario_id: req.usuario?.id || null,
          accion: `${accion} - ${req.method} ${req.originalUrl}`,
          tabla_afectada: tablaAfectada,
        }).catch((err) => console.error('Error audit:', err.message));
      }

      return originalJson(body);
    };

    next();
  };
};

module.exports = { audit };
