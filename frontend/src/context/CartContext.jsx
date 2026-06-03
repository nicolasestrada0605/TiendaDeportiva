import { createContext, useState, useContext, useCallback } from 'react';
import * as carritoService from '../services/carritoService';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const { usuario } = useAuth();

  const fetchCart = useCallback(async () => {
    if (!usuario) {
      setItems([]);
      return;
    }
    try {
      setLoading(true);
      const { data } = await carritoService.getCarrito();
      setItems(data.items || []);
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, [usuario]);

  const addItem = async (productoId, cantidad = 1) => {
    const { data } = await carritoService.addToCart({ producto_id: productoId, cantidad });
    setItems(data.items || []);
  };

  const updateItem = async (itemId, cantidad) => {
    const { data } = await carritoService.updateCartItem(itemId, { cantidad });
    setItems(data.items || []);
  };

  const removeItem = async (itemId) => {
    const { data } = await carritoService.removeFromCart(itemId);
    setItems(data.items || []);
  };

  const clear = async () => {
    const { data } = await carritoService.clearCart();
    setItems(data.items || []);
  };

  const subtotal = items.reduce((sum, item) => sum + item.cantidad * item.precio, 0);
  const total = subtotal;

  return (
    <CartContext.Provider value={{
      items, loading, subtotal, total, fetchCart, addItem, updateItem, removeItem, clear,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
