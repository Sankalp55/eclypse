import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import localProducts, { categories as localCategories } from '../data/products';

export const categories = localCategories;

export function useProducts() {
  const [products, setProducts] = useState(localProducts);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (data && data.length > 0) {
        setProducts(data.map(p => ({
          id: p.id,
          name: p.name,
          price: Number(p.price),
          originalPrice: Number(p.original_price),
          category: p.category,
          image: p.image,
          images: p.images || [p.image],
          rating: Number(p.rating),
          reviews: p.reviews_count,
          description: p.description,
          features: p.features || [],
          inStock: p.in_stock,
          badge: p.badge,
        })));
      }
      // If Supabase fails, we already have local products as default
      setLoading(false);
    };

    fetchProducts();
  }, []);

  return { products, loading };
}

export function useProduct(id) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      const { data } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .single();

      if (data) {
        setProduct({
          id: data.id,
          name: data.name,
          price: Number(data.price),
          originalPrice: Number(data.original_price),
          category: data.category,
          image: data.image,
          images: data.images || [data.image],
          rating: Number(data.rating),
          reviews: data.reviews_count,
          description: data.description,
          features: data.features || [],
          inStock: data.in_stock,
          badge: data.badge,
        });
      } else {
        // Fallback to local
        const local = localProducts.find(p => p.id === parseInt(id));
        setProduct(local || null);
      }
      setLoading(false);
    };

    fetchProduct();
  }, [id]);

  return { product, loading };
}
