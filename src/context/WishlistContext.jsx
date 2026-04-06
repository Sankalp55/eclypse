import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from './AuthContext';

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const { rawUser } = useAuth();
  const [items, setItems] = useState([]);

  const fetchWishlist = useCallback(async () => {
    if (!rawUser) {
      const stored = localStorage.getItem('eclypse_wishlist');
      setItems(stored ? JSON.parse(stored) : []);
      return;
    }
    const { data } = await supabase
      .from('wishlist_items')
      .select('*, product:products(*)')
      .eq('user_id', rawUser.id);

    if (data) {
      setItems(data.map(wi => ({
        id: wi.product.id,
        name: wi.product.name,
        price: Number(wi.product.price),
        originalPrice: Number(wi.product.original_price),
        image: wi.product.image,
        category: wi.product.category,
        rating: Number(wi.product.rating),
        reviews: wi.product.reviews_count,
        description: wi.product.description,
        wishlist_item_id: wi.id,
      })));
    }
  }, [rawUser]);

  useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist]);

  useEffect(() => {
    if (!rawUser) {
      localStorage.setItem('eclypse_wishlist', JSON.stringify(items));
    }
  }, [items, rawUser]);

  const addToWishlist = async (product) => {
    if (items.find(item => item.id === product.id)) return;
    if (rawUser) {
      await supabase
        .from('wishlist_items')
        .insert({ user_id: rawUser.id, product_id: product.id });
      await fetchWishlist();
    } else {
      setItems(prev => [...prev, product]);
    }
  };

  const removeFromWishlist = async (productId) => {
    if (rawUser) {
      await supabase
        .from('wishlist_items')
        .delete()
        .eq('user_id', rawUser.id)
        .eq('product_id', productId);
      await fetchWishlist();
    } else {
      setItems(prev => prev.filter(item => item.id !== productId));
    }
  };

  const isInWishlist = (productId) => items.some(item => item.id === productId);

  const toggleWishlist = (product) => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <WishlistContext.Provider value={{ items, addToWishlist, removeFromWishlist, isInWishlist, toggleWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => useContext(WishlistContext);
