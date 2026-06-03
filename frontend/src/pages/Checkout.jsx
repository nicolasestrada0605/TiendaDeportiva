import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { createPedido } from '../services/pedidoService';

export default function Checkout() {
  const { items, subtotal, clear } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleConfirm = async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await createPedido();
      await clear();
      navigate(`/mis-pedidos`);
    } catch (err) {
      setError(err.response?.data?.error || 'Error al procesar el pedido');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    navigate('/carrito');
    return null;
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Confirmar Compra</h1>

      {error && <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4">{error}</div>}

      <div className="card mb-6">
        <h2 className="font-semibold mb-4">Productos</h2>
        {items.map((item) => (
          <div key={item.id} className="flex justify-between py-2 border-b last:border-0">
            <span>{item.nombre} x{item.cantidad}</span>
            <span>${(item.cantidad * item.precio).toFixed(2)}</span>
          </div>
        ))}
        <div className="flex justify-between font-bold text-lg mt-4 pt-4 border-t">
          <span>Total</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
      </div>

      <button onClick={handleConfirm} disabled={loading} className="btn-primary w-full py-3 text-lg">
        {loading ? 'Procesando...' : 'Confirmar Compra'}
      </button>
    </div>
  );
}
