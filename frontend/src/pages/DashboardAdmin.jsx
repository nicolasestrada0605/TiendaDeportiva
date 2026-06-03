import { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { getIngresosTotales, getProductosMasVendidos, getClientesFrecuentes, getInventarioCritico, getVentasMensuales } from '../services/reporteService';
import { getProductos, createProducto, updateProducto, deleteProducto } from '../services/productoService';
import { getCategorias, createCategoria, deleteCategoria } from '../services/categoriaService';
import { getUsuarios } from '../services/usuarioService';
import { getPedidos, updatePedidoStatus } from '../services/pedidoService';
import { getMovimientos, registrarMovimiento } from '../services/inventarioService';

function AdminHome() {
  const [ingresos, setIngresos] = useState({ ingresos_totales: 0, total_pedidos: 0 });
  const [masVendidos, setMasVendidos] = useState([]);
  const [inventarioCritico, setInventarioCritico] = useState([]);

  useEffect(() => {
    getIngresosTotales().then(({ data }) => setIngresos(data)).catch(() => {});
    getProductosMasVendidos(5).then(({ data }) => setMasVendidos(data)).catch(() => {});
    getInventarioCritico().then(({ data }) => setInventarioCritico(data)).catch(() => {});
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard Administrador</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card">
          <p className="text-gray-500 text-sm">Ingresos Totales</p>
          <p className="text-2xl font-bold text-primary-600">${Number(ingresos.ingresos_totales).toFixed(2)}</p>
        </div>
        <div className="card">
          <p className="text-gray-500 text-sm">Total Pedidos</p>
          <p className="text-2xl font-bold">{ingresos.total_pedidos}</p>
        </div>
        <div className="card">
          <p className="text-gray-500 text-sm">Stock Crítico</p>
          <p className="text-2xl font-bold text-sport-red">{inventarioCritico.length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="font-semibold mb-4">Productos Más Vendidos</h2>
          <div className="space-y-3">
            {masVendidos.map((p) => (
              <div key={p.id} className="flex justify-between text-sm">
                <span>{p.nombre}</span>
                <span className="font-medium">{p.total_vendido} vendidos</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h2 className="font-semibold mb-4">Inventario Crítico</h2>
          {inventarioCritico.length === 0 ? (
            <p className="text-sm text-gray-500">No hay productos con stock crítico</p>
          ) : (
            <div className="space-y-3">
              {inventarioCritico.map((p) => (
                <div key={p.id} className="flex justify-between text-sm">
                  <span>{p.nombre}</span>
                  <span className="text-sport-red font-medium">Stock: {p.stock}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ProductsAdmin() {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ categoria_id: '', nombre: '', descripcion: '', precio: '', stock: '', stock_minimo: '10', color: '', talla: '' });

  useEffect(() => {
    getProductos().then(({ data }) => setProductos(data)).catch(() => {});
    getCategorias().then(({ data }) => setCategorias(data)).catch(() => {});
  }, []);

  const loadForm = (p = null) => {
    if (p) {
      setForm({ categoria_id: p.categoria_id, nombre: p.nombre, descripcion: p.descripcion || '', precio: p.precio, stock: p.stock, stock_minimo: p.stock_minimo, color: p.color || '', talla: p.talla || '' });
      setEditing(p.id);
    } else {
      setForm({ categoria_id: '', nombre: '', descripcion: '', precio: '', stock: '', stock_minimo: '10', color: '', talla: '' });
      setEditing(null);
    }
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await updateProducto(editing, form);
      } else {
        await createProducto(form);
      }
      setShowForm(false);
      const { data } = await getProductos();
      setProductos(data);
    } catch (err) {
      alert(err.response?.data?.error || 'Error al guardar');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('¿Desactivar este producto?')) return;
    await deleteProducto(id);
    setProductos((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">Productos</h2>
        <button onClick={() => loadForm()} className="btn-primary">Nuevo Producto</button>
      </div>

      {showForm && (
        <div className="card mb-6">
          <h3 className="font-semibold mb-4">{editing ? 'Editar' : 'Nuevo'} Producto</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Nombre</label>
              <input className="input-field" value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Categoría</label>
              <select className="input-field" value={form.categoria_id} onChange={(e) => setForm({ ...form, categoria_id: e.target.value })} required>
                <option value="">Seleccionar</option>
                {categorias.map((c) => <option key={c.id} value={c.id}>{c.nombre}</option>)}
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1">Descripción</label>
              <textarea className="input-field" value={form.descripcion} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Precio</label>
              <input type="number" step="0.01" className="input-field" value={form.precio} onChange={(e) => setForm({ ...form, precio: e.target.value })} required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Stock</label>
              <input type="number" className="input-field" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Stock Mínimo</label>
              <input type="number" className="input-field" value={form.stock_minimo} onChange={(e) => setForm({ ...form, stock_minimo: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Color</label>
              <input className="input-field" value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Talla</label>
              <input className="input-field" value={form.talla} onChange={(e) => setForm({ ...form, talla: e.target.value })} />
            </div>
            <div className="md:col-span-2 flex gap-2">
              <button type="submit" className="btn-primary">{editing ? 'Actualizar' : 'Crear'}</button>
              <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancelar</button>
            </div>
          </form>
        </div>
      )}

      <div className="card">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b">
              <th className="pb-3">Nombre</th>
              <th className="pb-3">Precio</th>
              <th className="pb-3">Stock</th>
              <th className="pb-3">Estado</th>
              <th className="pb-3">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((p) => (
              <tr key={p.id} className="border-b last:border-0">
                <td className="py-3">{p.nombre}</td>
                <td className="py-3">${Number(p.precio).toFixed(2)}</td>
                <td className="py-3">{p.stock}</td>
                <td className="py-3">
                  <span className={`px-2 py-1 rounded-full text-xs ${p.estado ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {p.estado ? 'Activo' : 'Inactivo'}
                  </span>
                </td>
                <td className="py-3 flex gap-2">
                  <button onClick={() => loadForm(p)} className="text-primary-600 hover:underline text-xs">Editar</button>
                  <button onClick={() => handleDelete(p.id)} className="text-sport-red hover:underline text-xs">Desactivar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function OrdersAdmin() {
  const [pedidos, setPedidos] = useState([]);

  useEffect(() => {
    getPedidos().then(({ data }) => setPedidos(data)).catch(() => {});
  }, []);

  const handleStatus = async (id, estado) => {
    await updatePedidoStatus(id, estado);
    setPedidos((prev) => prev.map((p) => p.id === id ? { ...p, estado } : p));
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-6">Pedidos</h2>
      <div className="card">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b">
              <th className="pb-3">N° Pedido</th>
              <th className="pb-3">Cliente</th>
              <th className="pb-3">Total</th>
              <th className="pb-3">Estado</th>
              <th className="pb-3">Fecha</th>
              <th className="pb-3">Acción</th>
            </tr>
          </thead>
          <tbody>
            {pedidos.map((p) => (
              <tr key={p.id} className="border-b last:border-0">
                <td className="py-3">{p.numero_pedido}</td>
                <td className="py-3">{p.nombre} {p.apellido}</td>
                <td className="py-3">${Number(p.total).toFixed(2)}</td>
                <td className="py-3">{p.estado}</td>
                <td className="py-3">{new Date(p.fecha).toLocaleDateString()}</td>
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
    </div>
  );
}

function InventoryAdmin() {
  const [movimientos, setMovimientos] = useState([]);
  const [productos, setProductos] = useState([]);
  const [form, setForm] = useState({ producto_id: '', tipo_movimiento: 'entrada', cantidad: '', observacion: '' });

  useEffect(() => {
    getMovimientos().then(({ data }) => setMovimientos(data)).catch(() => {});
    getProductos().then(({ data }) => setProductos(data.filter((p) => p.estado))).catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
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

  return (
    <div>
      <h2 className="text-xl font-bold mb-6">Inventario</h2>

      <div className="card mb-6">
        <h3 className="font-semibold mb-4">Registrar Movimiento</h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b">
              <th className="pb-3">Producto</th>
              <th className="pb-3">Tipo</th>
              <th className="pb-3">Cantidad</th>
              <th className="pb-3">Fecha</th>
              <th className="pb-3">Observación</th>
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
                <td className="py-3 text-gray-500">{m.observacion || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ReportsAdmin() {
  const [ventasMensuales, setVentasMensuales] = useState([]);
  const [clientesFrecuentes, setClientesFrecuentes] = useState([]);

  useEffect(() => {
    getVentasMensuales().then(({ data }) => setVentasMensuales(data)).catch(() => {});
    getClientesFrecuentes(5).then(({ data }) => setClientesFrecuentes(data)).catch(() => {});
  }, []);

  return (
    <div>
      <h2 className="text-xl font-bold mb-6">Reportes</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="font-semibold mb-4">Ventas Mensuales</h3>
          <div className="space-y-3">
            {ventasMensuales.map((v) => (
              <div key={v.mes} className="flex justify-between text-sm">
                <span>{v.mes}</span>
                <span className="font-medium">${Number(v.total_ventas).toFixed(2)} ({v.total_pedidos} pedidos)</span>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <h3 className="font-semibold mb-4">Clientes Frecuentes</h3>
          <div className="space-y-3">
            {clientesFrecuentes.map((c) => (
              <div key={c.id} className="flex justify-between text-sm">
                <span>{c.nombre} {c.apellido}</span>
                <span className="font-medium">{c.total_pedidos} pedidos - ${Number(c.total_gastado).toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function UsersAdmin() {
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    getUsuarios().then(({ data }) => setUsuarios(data)).catch(() => {});
  }, []);

  return (
    <div>
      <h2 className="text-xl font-bold mb-6">Usuarios</h2>
      <div className="card">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b">
              <th className="pb-3">Nombre</th>
              <th className="pb-3">Correo</th>
              <th className="pb-3">Rol</th>
              <th className="pb-3">Estado</th>
              <th className="pb-3">Registro</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map((u) => (
              <tr key={u.id} className="border-b last:border-0">
                <td className="py-3">{u.nombre} {u.apellido}</td>
                <td className="py-3">{u.correo}</td>
                <td className="py-3">
                  <span className={`px-2 py-1 rounded-full text-xs ${u.rol === 'admin' ? 'bg-purple-100 text-purple-800' : u.rol === 'empleado' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}`}>
                    {u.rol}
                  </span>
                </td>
                <td className="py-3">
                  <span className={`px-2 py-1 rounded-full text-xs ${u.estado ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {u.estado ? 'Activo' : 'Inactivo'}
                  </span>
                </td>
                <td className="py-3">{new Date(u.fecha_registro).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const tabs = [
  { path: '', label: 'Dashboard', component: AdminHome },
  { path: 'productos', label: 'Productos', component: ProductsAdmin },
  { path: 'pedidos', label: 'Pedidos', component: OrdersAdmin },
  { path: 'inventario', label: 'Inventario', component: InventoryAdmin },
  { path: 'reportes', label: 'Reportes', component: ReportsAdmin },
  { path: 'usuarios', label: 'Usuarios', component: UsersAdmin },
];

export default function DashboardAdmin() {
  const location = useLocation();
  const currentPath = location.pathname.replace('/admin/', '');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-6 gap-6">
      <div className="lg:col-span-1">
        <nav className="space-y-1">
          {tabs.map((tab) => (
            <Link key={tab.path} to={`/admin/${tab.path}`}
              className={`block px-4 py-2 rounded-lg text-sm ${currentPath === tab.path ? 'bg-primary-50 text-primary-700 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}>
              {tab.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="lg:col-span-5">
        <Routes>
          {tabs.map((tab) => (
            <Route key={tab.path} path={tab.path} element={<tab.component />} />
          ))}
        </Routes>
      </div>
    </div>
  );
}
