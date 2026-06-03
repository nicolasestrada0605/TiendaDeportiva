const express = require('express');
const router = express.Router();
const pedidoController = require('../controllers/pedidoController');
const { authenticate, authorize } = require('../middlewares/auth');

router.use(authenticate);

router.get('/', pedidoController.list);
router.get('/:id', pedidoController.getById);
router.post('/', pedidoController.create);
router.put('/:id/status', authorize('admin', 'empleado'), pedidoController.updateStatus);

module.exports = router;
