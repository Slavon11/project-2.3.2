import { SimpleGrid, Skeleton, Text, Card, Center } from '@mantine/core';
import { useProducts } from '../../hooks/useProducts';
import { ProductCard } from '../ProductCard/ProductCard';
import styles from './ProductCatalog.module.css';

export function ProductCatalog() {
  const { products, loading, error } = useProducts();

  if (error) {
    return (
      <Center h={100}>
        <Text>{error}</Text>
      </Center>
    );
  }

  return (
    <div className={styles.catalog}>
      <div className={styles.catalogGrid}>
        <Text fz={32} fw={600} pt={60} pb={50}>
          Catalog
        </Text>
        <SimpleGrid
          cols={{
            base: 1,
            sm: 2,
            md: 3,
            lg: 4,
          }}
          spacing={24}
          verticalSpacing={28}
        >
          {loading
            ? Array.from({ length: 12 }).map((_, index) => (
                <Card
                  key={index}
                  radius={24}
                  padding="md"
                  shadow="sm"
                  w={302}
                  h={412}
                >
                  <Skeleton height={276} radius={8} />
                </Card>
              ))
            : products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
        </SimpleGrid>
      </div>
    </div>
  );
}
