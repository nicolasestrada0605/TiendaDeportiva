import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useEffect } from 'react';

export default function Layout() {
  const { usuario, logout } = useAuth();
  const { items, fetchCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    if (usuario) fetchCart();
  }, [usuario, fetchCart]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="text-xl font-bold text-primary-600">
            Tienda Deportiva
          </Link>

          <div className="flex items-center gap-4">
            <Link to="/catalogo" className="text-gray-600 hover:text-primary-600">Catálogo</Link>

            {usuario ? (
              <>
                {usuario.rol === 'admin' && (
                  <Link to="/admin" className="text-gray-600 hover:text-primary-600">Admin</Link>
                )}
                {usuario.rol !== 'cliente' && (
                  <Link to="/empleado" className="text-gray-600 hover:text-primary-600">Panel</Link>
                )}
                <Link to="/mis-pedidos" className="text-gray-600 hover:text-primary-600">Pedidos</Link>
                <Link to="/carrito" className="text-gray-600 hover:text-primary-600 relative">
                  Carrito
                  {items.length > 0 && (
                    <span className="absolute -top-2 -right-4 bg-sport-orange text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {items.length}
                    </span>
                  )}
                </Link>
                <span className="text-gray-500 text-sm">{usuario.nombre}</span>
                <button onClick={handleLogout} className="btn-secondary text-sm">Salir</button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-600 hover:text-primary-600">Ingresar</Link>
                <Link to="/register" className="btn-primary text-sm">Registrarse</Link>
              </>
            )}
          </div>
        </nav>
      </header>

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <Outlet />
      </main>

      <footer className="bg-gray-800 text-gray-400 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-lg font-semibold text-white">Tienda Deportiva</p>
          <p className="mt-2">Ropa deportiva de alta calidad</p>
          <p className="mt-4 text-sm">&copy; {new Date().getFullYear()} Todos los derechos reservados</p>
        </div>
      </footer>
    </div>
  );
}
