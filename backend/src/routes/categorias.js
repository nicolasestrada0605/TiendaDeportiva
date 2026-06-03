const express = require('express');
const router = express.Router();
const categoriaController = require('../controllers/categoriaController');
const { authenticate, authorize } = require('../middlewares/auth');

router.get('/', categoriaController.list);
router.get('/:id', categoriaController.getById);
router.post('/', authenticate, authorize('admin'), categoriaController.create);
router.put('/:id', authenticate, authorize('admin'), categoriaController.update);
router.delete('/:id', authenticate, authorize('admin'), categoriaController.delete);

module.exports = router;
