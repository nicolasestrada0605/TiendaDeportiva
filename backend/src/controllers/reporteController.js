const reporteService = require('../services/reporteService');

class ReporteController {
  async ventasDiarias(req, res, next) {
    try {
      const data = await reporteService.ventasDiarias();
      res.json(data);
    } catch (error) {
      next(error);
    }
  }

  async ventasSemanales(req, res, next) {
    try {
      const data = await reporteService.ventasSemanales();
      res.json(data);
    } catch (error) {
      next(error);
    }
  }

  async ventasMensuales(req, res, next) {
    try {
      const data = await reporteService.ventasMensuales();
      res.json(data);
    } catch (error) {
      next(error);
    }
  }

  async productosMasVendidos(req, res, next) {
    try {
      const data = await reporteService.productosMasVendidos(req.query.limit);
      res.json(data);
    } catch (error) {
      next(error);
    }
  }

  async clientesFrecuentes(req, res, next) {
    try {
      const data = await reporteService.clientesFrecuentes(req.query.limit);
      res.json(data);
    } catch (error) {
      next(error);
    }
  }

  async inventarioCritico(req, res, next) {
    try {
      const data = await reporteService.inventarioCritico();
      res.json(data);
    } catch (error) {
      next(error);
    }
  }

  async ingresosTotales(req, res, next) {
    try {
      const data = await reporteService.ingresosTotales();
      res.json(data);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new ReporteController();
