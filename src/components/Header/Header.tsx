import { Badge, Button, Group, Text } from '@mantine/core';
import { useCart } from '../../hooks/useCart';
import { useState } from 'react';
import { IconShoppingCart } from '@tabler/icons-react';
import styles from './Header.module.css';
import { CartPopover } from '../CartPopover/CartPopover';

export function Header() {
  const { totalItems } = useCart();
  const [opened, setOpened] = useState(false);

  return (
    <header className={styles.header}>
      <Group justify="space-between" align="center" h={60} px="lg">
        <Group gap={8} className={styles.logo} align="center">
          <Text fw={600} fz={22} size="xl" pl="sm">
            Vegetable
          </Text>
          <Badge fw={500} fz={20} radius="xl" size="xl" bg="#54b46a">
            SHOP
          </Badge>
        </Group>

        <CartPopover opened={opened} onClose={() => setOpened(false)}>
          <Button
            radius="md"
            bg="#54b46a"
            fz={16}
            h={44}
            px={40}
            fw={600}
            onClick={() => setOpened((o) => !o)}
            leftSection={
              totalItems > 0 ? (
                <Badge
                  radius="xl"
                  size="xs"
                  fz={20}
                  fw={600}
                  c="#212529"
                  color="#ffffff"
                >
                  {totalItems}
                </Badge>
              ) : null
            }
            rightSection={<IconShoppingCart size={20} />}
          >
            Cart
          </Button>
        </CartPopover>
      </Group>
    </header>
  );
}
