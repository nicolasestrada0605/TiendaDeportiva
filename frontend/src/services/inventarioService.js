import api from './api';

export const getMovimientos = (productoId) =>
  api.get('/inventario', { params: { producto_id: productoId } });

export const registrarMovimiento = (data) =>
  api.post('/inventario', data);
