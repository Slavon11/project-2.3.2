import { renderHook, act } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { CartProvider } from '../context/CartProvider';
import { useCart } from '../hooks/useCart';
import type { Product } from '../types/index';

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <CartProvider>{children}</CartProvider>
);

const mockProduct: Product = {
  id: 1,
  name: 'Broccoli - 1 Kg',
  price: 120,
  image: 'https://example.com/broccoli.jpg',
  category: 'vegetables',
};

describe('CartContext', () => {
  it('добавляет товар в корзину', () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addToCart(mockProduct, 2);
    });

    expect(result.current.cart).toHaveLength(1);
    expect(result.current.cart[0].quantity).toBe(2);
    expect(result.current.totalItems).toBe(2);
    expect(result.current.totalPrice).toBe(240);
  });

  it('увеличивает и уменьшает количество', () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => result.current.addToCart(mockProduct, 1));

    act(() => result.current.increaseQuantity(1));
    expect(result.current.cart[0].quantity).toBe(2);

    act(() => result.current.decreaseQuantity(1));
    expect(result.current.cart[0].quantity).toBe(1);
  });

  it('удаляет товар при уменьшении количества до 0', () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => result.current.addToCart(mockProduct, 1));
    act(() => result.current.decreaseQuantity(1));

    expect(result.current.cart).toHaveLength(0);
    expect(result.current.totalItems).toBe(0);
    expect(result.current.totalPrice).toBe(0);
  });
});
