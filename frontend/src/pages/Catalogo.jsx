import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getProductos } from '../services/productoService';
import { getCategorias } from '../services/categoriaService';

export default function Catalogo() {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    categoria_id: searchParams.get('categoria_id') || '',
    talla: searchParams.get('talla') || '',
    color: searchParams.get('color') || '',
  });

  useEffect(() => {
    getCategorias().then(({ data }) => setCategorias(data)).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (filters.search) params.search = filters.search;
    if (filters.categoria_id) params.categoria_id = filters.categoria_id;
    if (filters.talla) params.talla = filters.talla;
    if (filters.color) params.color = filters.color;

    getProductos(params)
      .then(({ data }) => setProductos(data))
      .catch(() => setProductos([]))
      .finally(() => setLoading(false));
  }, [filters]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    const params = new URLSearchParams(searchParams);
    if (value) params.set(key, value);
    else params.delete(key);
    setSearchParams(params);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Catálogo de Productos</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <input type="text" placeholder="Buscar productos..." className="input-field"
          value={filters.search} onChange={(e) => handleFilterChange('search', e.target.value)} />

        <select className="input-field" value={filters.categoria_id}
          onChange={(e) => handleFilterChange('categoria_id', e.target.value)}>
          <option value="">Todas las categorías</option>
          {categorias.map((cat) => (
            <option key={cat.id} value={cat.id}>{cat.nombre}</option>
          ))}
        </select>

        <select className="input-field" value={filters.talla}
          onChange={(e) => handleFilterChange('talla', e.target.value)}>
          <option value="">Todas las tallas</option>
          {['XS', 'S', 'M', 'L', 'XL', '42', '43', 'Única'].map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>

        <select className="input-field" value={filters.color}
          onChange={(e) => handleFilterChange('color', e.target.value)}>
          <option value="">Todos los colores</option>
          {['Negro', 'Blanco', 'Azul', 'Gris', 'Rojo'].map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <p className="text-center text-gray-500 py-8">Cargando productos...</p>
      ) : productos.length === 0 ? (
        <p className="text-center text-gray-500 py-8">No se encontraron productos</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {productos.map((producto) => (
            <Link key={producto.id} to={`/productos/${producto.id}`} className="card hover:shadow-md transition-shadow">
              <div className="aspect-square bg-gray-100 rounded-lg mb-4 flex items-center justify-center text-4xl">
                {producto.imagen ? (
                  <img src={`/uploads/products/${producto.imagen}`} alt={producto.nombre}
                    className="w-full h-full object-cover rounded-lg" />
                ) : '👟'}
              </div>
              <h3 className="font-semibold text-gray-900">{producto.nombre}</h3>
              <p className="text-sm text-gray-500 mb-2">{producto.categoria_nombre}</p>
              <p className="text-lg font-bold text-primary-600">${Number(producto.precio).toFixed(2)}</p>
              <p className={`text-sm ${producto.stock > 0 ? 'text-sport-green' : 'text-sport-red'}`}>
                {producto.stock > 0 ? 'Disponible' : 'Agotado'}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
