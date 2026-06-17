import { renderHook, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { useProducts } from '../hooks/useProducts';
import * as api from '../api/products';

const mockProducts = [
  {
    id: 1,
    name: 'Broccoli - 1 Kg',
    price: 120,
    image: 'https://example.com/broccoli.jpg',
    category: 'vegetables',
  },
  {
    id: 2,
    name: 'Tomato - 1 Kg',
    price: 16,
    image: 'https://example.com/tomato.jpg',
    category: 'vegetables',
  },
];

describe('useProducts', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('успешно загружает список товаров', async () => {
    vi.spyOn(api, 'loadProducts').mockResolvedValue(mockProducts);

    const { result } = renderHook(() => useProducts());

    expect(result.current.loading).toBe(true);
    expect(result.current.products).toEqual([]);
    expect(result.current.error).toBeNull();

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.products).toEqual(mockProducts);
    expect(result.current.error).toBeNull();
  });

  it('обрабатывает ошибку при загрузке товаров', async () => {
    vi.spyOn(api, 'loadProducts').mockRejectedValue(new Error('Network Error'));

    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.error).toBe('Не удалось загрузить товары');
    expect(result.current.products).toEqual([]);
  });
});
