import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Carrito() {
  const { items, subtotal, updateItem, removeItem, clear, loading } = useCart();

  if (loading) return <p className="text-center py-8">Cargando carrito...</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Mi Carrito</h1>

      {items.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg mb-4">Tu carrito está vacío</p>
          <Link to="/catalogo" className="btn-primary">Ver Catálogo</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={item.id} className="card flex gap-4">
                <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center text-2xl flex-shrink-0">
                  {item.imagen ? <img src={`/uploads/products/${item.imagen}`} alt={item.nombre}
                    className="w-full h-full object-cover rounded-lg" /> : '👟'}
                </div>

                <div className="flex-1">
                  <h3 className="font-semibold">{item.nombre}</h3>
                  <p className="text-primary-600 font-bold">${Number(item.precio).toFixed(2)}</p>

                  <div className="flex items-center gap-4 mt-2">
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateItem(item.id, Math.max(1, item.cantidad - 1))}
                        className="btn-secondary text-sm px-2 py-1">-</button>
                      <span className="w-8 text-center">{item.cantidad}</span>
                      <button onClick={() => updateItem(item.id, item.cantidad + 1)}
                        className="btn-secondary text-sm px-2 py-1">+</button>
                    </div>
                    <button onClick={() => removeItem(item.id)} className="text-sport-red text-sm hover:underline">
                      Eliminar
                    </button>
                  </div>
                </div>

                <div className="text-right">
                  <p className="font-bold">${(item.cantidad * item.precio).toFixed(2)}</p>
                </div>
              </div>
            ))}

            <button onClick={clear} className="btn-secondary text-sm">Vaciar Carrito</button>
          </div>

          <div className="card h-fit">
            <h2 className="text-lg font-bold mb-4">Resumen</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Envío</span>
                <span className="text-sport-green">Gratis</span>
              </div>
              <div className="border-t pt-2 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
            </div>
            <Link to="/checkout" className="btn-primary w-full mt-4 text-center block">
              Proceder al Pago
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
