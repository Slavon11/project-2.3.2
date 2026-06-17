import { useEffect, useState } from 'react';
import type { Product } from '../types';
import { loadProducts } from '../api/products';

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadProducts()
      .then(setProducts)
      .catch(() => setError('Не удалось загрузить товары'))
      .finally(() => setLoading(false));
  }, []);

  return { products, loading, error };
}
