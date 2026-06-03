const express = require('express');
const router = express.Router();
const reporteController = require('../controllers/reporteController');
const { authenticate, authorize } = require('../middlewares/auth');

router.use(authenticate, authorize('admin', 'empleado'));

router.get('/ventas-diarias', reporteController.ventasDiarias);
router.get('/ventas-semanales', reporteController.ventasSemanales);
router.get('/ventas-mensuales', reporteController.ventasMensuales);
router.get('/productos-mas-vendidos', reporteController.productosMasVendidos);
router.get('/clientes-frecuentes', reporteController.clientesFrecuentes);
router.get('/inventario-critico', reporteController.inventarioCritico);
router.get('/ingresos-totales', reporteController.ingresosTotales);

module.exports = router;
