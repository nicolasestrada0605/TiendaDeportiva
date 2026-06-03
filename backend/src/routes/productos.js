const express = require('express');
const router = express.Router();
const productoController = require('../controllers/productoController');
const { authenticate, authorize } = require('../middlewares/auth');
const upload = require('../middlewares/upload');

router.get('/', productoController.list);
router.get('/low-stock', authenticate, authorize('admin', 'empleado'), productoController.lowStock);
router.get('/:id', productoController.getById);
router.post('/', authenticate, authorize('admin'), upload.single('imagen'), productoController.create);
router.put('/:id', authenticate, authorize('admin'), upload.single('imagen'), productoController.update);
router.delete('/:id', authenticate, authorize('admin'), productoController.delete);

module.exports = router;
