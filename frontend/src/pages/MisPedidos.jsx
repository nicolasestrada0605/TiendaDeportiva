import { useState, useEffect } from 'react';
import { getPedidos } from '../services/pedidoService';

const statusColors = {
  'Pendiente': 'bg-yellow-100 text-yellow-800',
  'En proceso': 'bg-blue-100 text-blue-800',
  'Enviado': 'bg-purple-100 text-purple-800',
  'Entregado': 'bg-green-100 text-green-800',
  'Cancelado': 'bg-red-100 text-red-800',
};

export default function MisPedidos() {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPedidos()
      .then(({ data }) => setPedidos(data))
      .catch(() => setPedidos([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-center py-8">Cargando pedidos...</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Mis Pedidos</h1>

      {pedidos.length === 0 ? (
        <p className="text-gray-500 text-center py-8">No tienes pedidos aún</p>
      ) : (
        <div className="space-y-4">
          {pedidos.map((pedido) => (
            <div key={pedido.id} className="card">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-sm text-gray-500">Pedido #{pedido.numero_pedido}</p>
                  <p className="text-sm text-gray-500">{new Date(pedido.fecha).toLocaleDateString('es-CO')}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[pedido.estado] || ''}`}>
                  {pedido.estado}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold">${Number(pedido.total).toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
