import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProducto } from '../services/productoService';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function ProductoDetalle() {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cantidad, setCantidad] = useState(1);
  const [adding, setAdding] = useState(false);
  const { addItem } = useCart();
  const { usuario } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    getProducto(id)
      .then(({ data }) => setProducto(data))
      .catch(() => navigate('/'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const handleAddToCart = async () => {
    if (!usuario) return navigate('/login');
    setAdding(true);
    try {
      await addItem(Number(id), cantidad);
    } finally {
      setAdding(false);
    }
  };

  if (loading) return <p className="text-center py-8">Cargando...</p>;
  if (!producto) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="aspect-square bg-gray-100 rounded-2xl flex items-center justify-center text-8xl">
        {producto.imagen ? (
          <img src={`/uploads/products/${producto.imagen}`} alt={producto.nombre}
            className="w-full h-full object-cover rounded-2xl" />
        ) : '👟'}
      </div>

      <div>
        <p className="text-sm text-primary-600 font-medium mb-2">{producto.categoria_nombre}</p>
        <h1 className="text-3xl font-bold mb-4">{producto.nombre}</h1>
        <p className="text-gray-600 mb-6">{producto.descripcion}</p>

        <p className="text-3xl font-bold text-primary-600 mb-4">
          ${Number(producto.precio).toFixed(2)}
        </p>

        <div className="flex gap-4 text-sm text-gray-600 mb-6">
          {producto.talla && <span>Talla: <strong>{producto.talla}</strong></span>}
          {producto.color && <span>Color: <strong>{producto.color}</strong></span>}
        </div>

        <div className="flex items-center gap-2 mb-4">
          <span className={`w-3 h-3 rounded-full ${producto.stock > 0 ? 'bg-sport-green' : 'bg-sport-red'}`} />
          <span className="text-sm">{producto.stock > 0 ? 'En stock' : 'Agotado'}</span>
        </div>

        {producto.stock > 0 && (
          <div className="flex items-center gap-4 mb-6">
            <label className="text-sm font-medium">Cantidad:</label>
            <input type="number" min="1" max={producto.stock} value={cantidad}
              onChange={(e) => setCantidad(Math.min(Number(e.target.value), producto.stock))}
              className="input-field w-20 text-center" />
          </div>
        )}

        <button onClick={handleAddToCart} disabled={adding || producto.stock === 0}
          className="btn-primary px-8 py-3 text-lg">
          {adding ? 'Agregando...' : producto.stock > 0 ? 'Agregar al Carrito' : 'Agotado'}
        </button>
      </div>
    </div>
  );
}
