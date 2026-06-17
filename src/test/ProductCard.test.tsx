import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { ProductCard } from '../components/ProductCard/ProductCard';
import { CartProvider } from '../context/CartProvider';
import { MantineProvider } from '@mantine/core';

const mockProduct = {
  id: 1,
  name: 'Broccoli - 1 Kg',
  price: 120,
  image: 'https://example.com/broccoli.jpg',
  category: 'vegetables',
};

describe('ProductCard', () => {
  it('отображает название, цену и изображение товара', () => {
    render(
      <MantineProvider>
        <CartProvider>
          <ProductCard product={mockProduct} />
        </CartProvider>
      </MantineProvider>,
    );

    expect(screen.getByText('Broccoli')).toBeInTheDocument();
    expect(screen.getByText('1 Kg')).toBeInTheDocument();
    expect(screen.getByText('$ 120')).toBeInTheDocument();
  });

  it('меняет количество при нажатии на + и -', () => {
    render(
      <MantineProvider>
        <CartProvider>
          <ProductCard product={mockProduct} />
        </CartProvider>
      </MantineProvider>,
    );

    const buttons = screen.getAllByRole('button');
    const plusButton = buttons.find((btn) => btn.innerHTML.includes('plus'))!;
    const minusButton = buttons.find((btn) => btn.innerHTML.includes('minus'))!;

    expect(screen.getByText('1')).toBeInTheDocument();

    fireEvent.click(plusButton);
    expect(screen.getByText('2')).toBeInTheDocument();

    fireEvent.click(minusButton);
    expect(screen.getByText('1')).toBeInTheDocument();
  });
});
