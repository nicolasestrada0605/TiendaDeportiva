import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Register from './pages/Register';
import Inicio from './pages/Inicio';
import Catalogo from './pages/Catalogo';
import ProductoDetalle from './pages/ProductoDetalle';
import Carrito from './pages/Carrito';
import Checkout from './pages/Checkout';
import MisPedidos from './pages/MisPedidos';
import DashboardAdmin from './pages/DashboardAdmin';
import DashboardEmpleado from './pages/DashboardEmpleado';

function PrivateRoute({ children, roles }) {
  const { usuario } = useAuth();
  if (!usuario) return <Navigate to="/login" />;
  if (roles && !roles.includes(usuario.rol)) return <Navigate to="/" />;
  return children;
}

function App() {
  const { usuario } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={usuario ? <Navigate to="/" /> : <Login />} />
      <Route path="/register" element={usuario ? <Navigate to="/" /> : <Register />} />
      <Route element={<Layout />}>
        <Route path="/" element={<Inicio />} />
        <Route path="/catalogo" element={<Catalogo />} />
        <Route path="/productos/:id" element={<ProductoDetalle />} />
        <Route path="/carrito" element={<PrivateRoute><Carrito /></PrivateRoute>} />
        <Route path="/checkout" element={<PrivateRoute><Checkout /></PrivateRoute>} />
        <Route path="/mis-pedidos" element={<PrivateRoute><MisPedidos /></PrivateRoute>} />
        <Route path="/admin/*" element={<PrivateRoute roles={['admin']}><DashboardAdmin /></PrivateRoute>} />
        <Route path="/empleado" element={<PrivateRoute roles={['admin', 'empleado']}><DashboardEmpleado /></PrivateRoute>} />
      </Route>
    </Routes>
  );
}

export default App;
