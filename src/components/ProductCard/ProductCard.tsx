import { useState } from 'react';
import type { Product } from '../../types';
import styles from './ProductCard.module.css';
import { useCart } from '../../hooks/useCart';
import { Card, Image, Text, Button, Group } from '@mantine/core';
import { IconMinus, IconPlus, IconShoppingCart } from '@tabler/icons-react';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setQuantity(1);
  };

  const nameProducts = product.name.split(' - ');
  const mainName = nameProducts[0];
  const unit = nameProducts[1] ? nameProducts[1] : '';

  return (
    <Card radius={24} padding="md" shadow="sm" w={302} className={styles.card}>
      <Image src={product.image} fit="contain" w={276} />

      <Group align="center" justify="space-between" mt="auto" py="md">
        <Text fw={700} fz={18}>
          {mainName}
          {unit && (
            <Text component="span" c="#868E96" fz={14} fw={600} pl={12}>
              {unit}
            </Text>
          )}
        </Text>

        <Group gap="xs">
          <Button
            className={styles.button}
            size="xs"
            radius={8}
            variant="default"
            onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
          >
            <IconMinus size={12} />
          </Button>
          <Text fz={16} fw={400}>
            {quantity}
          </Text>
          <Button
            className={styles.button}
            size="xs"
            radius={8}
            variant="default"
            onClick={() => setQuantity((prev) => prev + 1)}
          >
            <IconPlus size={12} />
          </Button>
        </Group>
      </Group>

      <Group align="center" justify="space-between">
        <Text fw={600} fz={20}>
          $ {product.price}
        </Text>

        <Button
          className={styles.addToCart}
          bg="#E7FAEB"
          c="#3B944E"
          fz={16}
          fw={600}
          w={204}
          onClick={handleAddToCart}
          rightSection={<IconShoppingCart size={20} />}
        >
          Add to cart
        </Button>
      </Group>
    </Card>
  );
}
