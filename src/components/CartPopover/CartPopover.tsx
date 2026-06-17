import { Popover, Text, Group, Stack, Divider, Image } from '@mantine/core';
import cartEmptyImage from '../../assets/cart_empty.svg';
import { useCart } from '../../hooks/useCart';
import { CartPopoverItem } from '../CartPopoverItem/CartPopoverItem';
import styles from './CartPopover.module.css';

interface CartPopoverProps {
  children: React.ReactNode;
  opened: boolean;
  onClose: () => void;
}

export function CartPopover({ opened, onClose, children }: CartPopoverProps) {
  const { cart, totalPrice } = useCart();

  return (
    <Popover
      opened={opened}
      onChange={onClose}
      position="bottom-end"
      offset={20}
      shadow="md"
      radius={16}
    >
      <Popover.Target>
        <div>{children}</div>
      </Popover.Target>

      <Popover.Dropdown p={24}>
        <Stack>
          {cart.length === 0 ? (
            <div className={styles.cart}>
              <Image src={cartEmptyImage} w={120} mx="auto" />
              <Text ta="center" pt={24} c="dimmed">
                You cart is empty!
              </Text>
            </div>
          ) : (
            <>
              <div className={styles.scroll}>
                <Stack gap="sm">
                  {cart.map((item, index) => (
                    <CartPopoverItem
                      key={item.product.id}
                      cart={item}
                      withDivider={index < cart.length - 1}
                    />
                  ))}
                </Stack>
              </div>

              <Divider />

              <Group justify="space-between" align="center" ff="Inter">
                <Text fw={600} fz={16}>
                  Total
                </Text>
                <Text fw={600} fz={16}>
                  $ {totalPrice}
                </Text>
              </Group>
            </>
          )}
        </Stack>
      </Popover.Dropdown>
    </Popover>
  );
}
