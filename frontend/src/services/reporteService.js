import api from './api';

export const getVentasDiarias = () => api.get('/reportes/ventas-diarias');
export const getVentasSemanales = () => api.get('/reportes/ventas-semanales');
export const getVentasMensuales = () => api.get('/reportes/ventas-mensuales');
export const getProductosMasVendidos = (limit) => api.get('/reportes/productos-mas-vendidos', { params: { limit } });
export const getClientesFrecuentes = (limit) => api.get('/reportes/clientes-frecuentes', { params: { limit } });
export const getInventarioCritico = () => api.get('/reportes/inventario-critico');
export const getIngresosTotales = () => api.get('/reportes/ingresos-totales');
