import { useState, useEffect } from 'react';
import { getPedidos, updatePedidoStatus } from '../services/pedidoService';
import { getProductos } from '../services/productoService';
import { getMovimientos, registrarMovimiento } from '../services/inventarioService';
import { getVentasDiarias, getInventarioCritico } from '../services/reporteService';

export default function DashboardEmpleado() {
  const [pedidos, setPedidos] = useState([]);
  const [productos, setProductos] = useState([]);
  const [movimientos, setMovimientos] = useState([]);
  const [ventasDiarias, setVentasDiarias] = useState([]);
  const [inventarioCritico, setInventarioCritico] = useState([]);
  const [activeTab, setActiveTab] = useState('pedidos');
  const [form, setForm] = useState({ producto_id: '', tipo_movimiento: 'entrada', cantidad: '', observacion: '' });

  useEffect(() => {
    getPedidos().then(({ data }) => setPedidos(data)).catch(() => {});
    getProductos().then(({ data }) => setProductos(data.filter((p) => p.estado))).catch(() => {});
    getMovimientos().then(({ data }) => setMovimientos(data)).catch(() => {});
    getVentasDiarias().then(({ data }) => setVentasDiarias(data)).catch(() => {});
    getInventarioCritico().then(({ data }) => setInventarioCritico(data)).catch(() => {});
  }, []);

  const handleStatus = async (id, estado) => {
    await updatePedidoStatus(id, estado);
    setPedidos((prev) => prev.map((p) => p.id === id ? { ...p, estado } : p));
  };

  const handleInventorySubmit = async (e) => {
    e.preventDefault();
    try {
      await registrarMovimiento(form);
      setForm({ producto_id: '', tipo_movimiento: 'entrada', cantidad: '', observacion: '' });
      const { data } = await getMovimientos();
      setMovimientos(data);
    } catch (err) {
      alert(err.response?.data?.error || 'Error al registrar');
    }
  };

  const tabs = [
    { id: 'pedidos', label: 'Pedidos' },
    { id: 'inventario', label: 'Inventario' },
    { id: 'reportes', label: 'Reportes' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Panel Empleado</h1>

      <div className="flex gap-2 mb-6">
        {tabs.map((tab) => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${activeTab === tab.id ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'pedidos' && (
        <div className="card">
          <h2 className="font-semibold mb-4">Pedidos Recientes</h2>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left border-b">
                <th className="pb-3">N°</th>
                <th className="pb-3">Cliente</th>
                <th className="pb-3">Total</th>
                <th className="pb-3">Estado</th>
                <th className="pb-3">Actualizar</th>
              </tr>
            </thead>
            <tbody>
              {pedidos.map((p) => (
                <tr key={p.id} className="border-b last:border-0">
                  <td className="py-3">{p.numero_pedido}</td>
                  <td className="py-3">{p.nombre} {p.apellido}</td>
                  <td className="py-3">${Number(p.total).toFixed(2)}</td>
                  <td className="py-3">{p.estado}</td>
                  <td className="py-3">
                    <select value={p.estado} onChange={(e) => handleStatus(p.id, e.target.value)}
                      className="input-field text-xs py-1">
                      {['Pendiente', 'En proceso', 'Enviado', 'Entregado', 'Cancelado'].map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'inventario' && (
        <div>
          <div className="card mb-6">
            <h3 className="font-semibold mb-4">Registrar Movimiento</h3>
            <form onSubmit={handleInventorySubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Producto</label>
                <select className="input-field" value={form.producto_id} onChange={(e) => setForm({ ...form, producto_id: e.target.value })} required>
                  <option value="">Seleccionar</option>
                  {productos.map((p) => <option key={p.id} value={p.id}>{p.nombre}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Tipo</label>
                <select className="input-field" value={form.tipo_movimiento} onChange={(e) => setForm({ ...form, tipo_movimiento: e.target.value })}>
                  <option value="entrada">Entrada</option>
                  <option value="salida">Salida</option>
                  <option value="ajuste">Ajuste</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Cantidad</label>
                <input type="number" className="input-field" value={form.cantidad} onChange={(e) => setForm({ ...form, cantidad: e.target.value })} required min="1" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Observación</label>
                <input className="input-field" value={form.observacion} onChange={(e) => setForm({ ...form, observacion: e.target.value })} />
              </div>
              <div className="md:col-span-2">
                <button type="submit" className="btn-primary">Registrar</button>
              </div>
            </form>
          </div>

          <div className="card">
            <h3 className="font-semibold mb-4">Historial de Movimientos</h3>
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left border-b">
                  <th className="pb-3">Producto</th>
                  <th className="pb-3">Tipo</th>
                  <th className="pb-3">Cantidad</th>
                  <th className="pb-3">Fecha</th>
                </tr>
              </thead>
              <tbody>
                {movimientos.map((m) => (
                  <tr key={m.id} className="border-b last:border-0">
                    <td className="py-3">{m.producto_nombre}</td>
                    <td className="py-3">
                      <span className={`px-2 py-1 rounded-full text-xs ${m.tipo_movimiento === 'entrada' ? 'bg-green-100 text-green-800' : m.tipo_movimiento === 'salida' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}`}>
                        {m.tipo_movimiento}
                      </span>
                    </td>
                    <td className="py-3">{m.cantidad}</td>
                    <td className="py-3">{new Date(m.fecha).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'reportes' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card">
            <h3 className="font-semibold mb-4">Ventas del Día</h3>
            {ventasDiarias.length === 0 ? (
              <p className="text-sm text-gray-500">No hay ventas registradas hoy</p>
            ) : (
              ventasDiarias.map((v) => (
                <div key={v.dia} className="flex justify-between text-sm">
                  <span>{v.dia}</span>
                  <span className="font-medium">${Number(v.total_ventas).toFixed(2)} ({v.total_pedidos})</span>
                </div>
              ))
            )}
          </div>
          <div className="card">
            <h3 className="font-semibold mb-4">Inventario Crítico</h3>
            {inventarioCritico.length === 0 ? (
              <p className="text-sm text-gray-500">No hay productos críticos</p>
            ) : (
              inventarioCritico.map((p) => (
                <div key={p.id} className="flex justify-between text-sm">
                  <span>{p.nombre}</span>
                  <span className="text-sport-red font-medium">Stock: {p.stock}</span>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
