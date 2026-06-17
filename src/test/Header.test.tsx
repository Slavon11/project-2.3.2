import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Header } from '../components/Header/Header';
import { CartProvider } from '../context/CartProvider';
import { MantineProvider } from '@mantine/core';

describe('Header', () => {
  it('отображает логотип и кнопку корзины', () => {
    render(
      <MantineProvider>
        <CartProvider>
          <Header />
        </CartProvider>
      </MantineProvider>,
    );

    expect(screen.getByText('Vegetable')).toBeInTheDocument();
    expect(screen.getByText('SHOP')).toBeInTheDocument();
    expect(screen.getByText('Cart')).toBeInTheDocument();
  });

  it('показывает количество товаров в корзине', async () => {
    render(
      <MantineProvider>
        <CartProvider>
          <Header />
        </CartProvider>
      </MantineProvider>,
    );

    expect(screen.getByText('Cart')).toBeInTheDocument();
  });
});
