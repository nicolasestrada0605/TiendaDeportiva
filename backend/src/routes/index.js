const express = require('express');
const router = express.Router();

router.use('/auth', require('./auth'));
router.use('/usuarios', require('./usuarios'));
router.use('/productos', require('./productos'));
router.use('/categorias', require('./categorias'));
router.use('/inventario', require('./inventario'));
router.use('/carrito', require('./carrito'));
router.use('/pedidos', require('./pedidos'));
router.use('/reportes', require('./reportes'));

module.exports = router;
