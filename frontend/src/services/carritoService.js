import api from './api';

export const getCarrito = () => api.get('/carrito');
export const addToCart = (data) => api.post('/carrito/items', data);
export const updateCartItem = (id, data) => api.put(`/carrito/items/${id}`, data);
export const removeFromCart = (id) => api.delete(`/carrito/items/${id}`);
export const clearCart = () => api.delete('/carrito');
