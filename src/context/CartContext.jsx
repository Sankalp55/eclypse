import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { rawUser } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch cart from Supabase when user logs in
  const fetchCart = useCallback(async () => {
    if (!rawUser) {
      // Load from localStorage for guest users
      const stored = localStorage.getItem('eclypse_cart');
      setItems(stored ? JSON.parse(stored) : []);
      return;
    }
    setLoading(true);
    const { data } = await supabase
      .from('cart_items')
      .select('*, product:products(*)')
      .eq('user_id', rawUser.id);

    if (data) {
      setItems(data.map(ci => ({
        id: ci.product.id,
        name: ci.product.name,
        price: Number(ci.product.price),
        originalPrice: Number(ci.product.original_price),
        image: ci.product.image,
        category: ci.product.category,
        quantity: ci.quantity,
        cart_item_id: ci.id,
      })));
    }
    setLoading(false);
  }, [rawUser]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  // Save guest cart to localStorage
  useEffect(() => {
    if (!rawUser) {
      localStorage.setItem('eclypse_cart', JSON.stringify(items));
    }
  }, [items, rawUser]);

  const addToCart = async (product, quantity = 1) => {
    if (rawUser) {
      const existing = items.find(i => i.id === product.id);
      if (existing) {
        await supabase
          .from('cart_items')
          .update({ quantity: existing.quantity + quantity })
          .eq('user_id', rawUser.id)
          .eq('product_id', product.id);
      } else {
        await supabase
          .from('cart_items')
          .insert({ user_id: rawUser.id, product_id: product.id, quantity });
      }
      await fetchCart();
    } else {
      setItems(prev => {
        const existing = prev.find(item => item.id === product.id);
        if (existing) {
          return prev.map(item =>
            item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
          );
        }
        return [...prev, { ...product, quantity }];
      });
    }
  };

  const removeFromCart = async (productId) => {
    if (rawUser) {
      await supabase
        .from('cart_items')
        .delete()
        .eq('user_id', rawUser.id)
        .eq('product_id', productId);
      await fetchCart();
    } else {
      setItems(prev => prev.filter(item => item.id !== productId));
    }
  };

  const updateQuantity = async (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    if (rawUser) {
      await supabase
        .from('cart_items')
        .update({ quantity })
        .eq('user_id', rawUser.id)
        .eq('product_id', productId);
      await fetchCart();
    } else {
      setItems(prev =>
        prev.map(item => item.id === productId ? { ...item, quantity } : item)
      );
    }
  };

  const clearCart = async () => {
    if (rawUser) {
      await supabase
        .from('cart_items')
        .delete()
        .eq('user_id', rawUser.id);
    }
    setItems([]);
    localStorage.removeItem('eclypse_cart');
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 100 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <CartContext.Provider value={{
      items, addToCart, removeFromCart, updateQuantity, clearCart,
      totalItems, subtotal, shipping, tax, total, loading
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
