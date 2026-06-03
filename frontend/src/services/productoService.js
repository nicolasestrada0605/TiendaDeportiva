import api from './api';

export const getProductos = (filters = {}) =>
  api.get('/productos', { params: filters });

export const getProducto = (id) =>
  api.get(`/productos/${id}`);

export const createProducto = (data) =>
  api.post('/productos', data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

export const updateProducto = (id, data) =>
  api.put(`/productos/${id}`, data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

export const deleteProducto = (id) =>
  api.delete(`/productos/${id}`);

export const getLowStock = () =>
  api.get('/productos/low-stock');
