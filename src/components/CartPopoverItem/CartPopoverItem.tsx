import { Group, Image, Text, Button, Stack, Divider } from '@mantine/core';
import type { CartItem } from '../../types';
import { useCart } from '../../hooks/useCart';
import { IconMinus, IconPlus } from '@tabler/icons-react';
import styles from './CartPopoverItem.module.css';

interface CartPopoverItemProps {
  cart: CartItem;
  withDivider?: boolean;
}

export function CartPopoverItem({
  cart,
  withDivider = true,
}: CartPopoverItemProps) {
  const { increaseQuantity, decreaseQuantity } = useCart();

  const nameProducts = cart.product.name.split(' - ');
  const mainName = nameProducts[0];
  const unit = nameProducts[1] ? nameProducts[1] : '';

  return (
    <div>
      <Group align="center" justify="space-between" className={styles.item}>
        <Image src={cart.product.image} fit="contain" w={64} h={64} />
        <Stack w={320} gap={4}>
          <Text fw={600} fz={18}>
            {mainName}
            {unit && (
              <Text component="span" c="#868E96" fz={14} fw={600} pl={12}>
                {unit}
              </Text>
            )}
          </Text>

          <Group align="center" justify="space-between">
            <Text fw={600} fz={20}>
              $ {cart.product.price}
            </Text>

            <Group gap="xs">
              <Button
                className={styles.button}
                size="xs"
                radius={8}
                variant="default"
                onClick={() => decreaseQuantity(cart.product.id)}
              >
                <IconMinus size={12} />
              </Button>
              <Text fz={16} fw={400}>
                {cart.quantity}
              </Text>
              <Button
                className={styles.button}
                size="xs"
                radius={8}
                variant="default"
                onClick={() => increaseQuantity(cart.product.id)}
              >
                <IconPlus size={12} />
              </Button>
            </Group>
          </Group>
          {withDivider && <Divider mt={8} />}
        </Stack>
      </Group>
    </div>
  );
}
