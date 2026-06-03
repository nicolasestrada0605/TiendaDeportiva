const express = require('express');
const router = express.Router();
const inventarioController = require('../controllers/inventarioController');
const { authenticate, authorize } = require('../middlewares/auth');

router.get('/', authenticate, authorize('admin', 'empleado'), inventarioController.list);
router.post('/', authenticate, authorize('admin'), inventarioController.registrar);

module.exports = router;
