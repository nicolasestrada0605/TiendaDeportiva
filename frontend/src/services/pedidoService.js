import api from './api';

export const getPedidos = () => api.get('/pedidos');
export const getPedido = (id) => api.get(`/pedidos/${id}`);
export const createPedido = () => api.post('/pedidos');
export const updatePedidoStatus = (id, estado) => api.put(`/pedidos/${id}/status`, { estado });
