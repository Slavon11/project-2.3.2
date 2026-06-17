import { useState } from 'react';
import { CartContext } from './CartContext';
import type { CartItem, Product } from '../types';

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);

  const totalPrice = cart.reduce((sum, item) => {
    return sum + item.product.price * item.quantity;
  }, 0);

  const totalItems = cart.reduce((sum, item) => {
    return sum + item.quantity;
  }, 0);

  function addToCart(product: Product, quantity: number) {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);

      if (existing) {
        return prev.map((item) => {
          if (item.product.id === product.id) {
            return { ...item, quantity: item.quantity + quantity };
          }
          return item;
        });
      } else {
        return [...prev, { product, quantity }];
      }
    });
  }

  const increaseQuantity = (id: number) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item.product.id === id) {
          return { ...item, quantity: item.quantity + 1 };
        }
        return item;
      }),
    );
  };

  const decreaseQuantity = (id: number) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === id);

      if (existing && existing.quantity === 1) {
        return prev.filter((item) => item.product.id !== id);
      }

      return prev.map((item) => {
        if (item.product.id === id) {
          return { ...item, quantity: item.quantity - 1 };
        }
        return item;
      });
    });
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        totalPrice,
        totalItems,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
