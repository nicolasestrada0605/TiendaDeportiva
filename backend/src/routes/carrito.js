const express = require('express');
const router = express.Router();
const carritoController = require('../controllers/carritoController');
const { authenticate } = require('../middlewares/auth');

router.use(authenticate);

router.get('/', carritoController.getCart);
router.post('/items', carritoController.addItem);
router.put('/items/:id', carritoController.updateItem);
router.delete('/items/:id', carritoController.removeItem);
router.delete('/', carritoController.clear);

module.exports = router;
