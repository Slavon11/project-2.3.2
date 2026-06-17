import ky from 'ky';
import type { Product } from '../types';

export async function loadProducts(): Promise<Product[]> {
  try {
    const data = await ky
      .get(
        'https://res.cloudinary.com/sivadass/raw/upload/v1535817394/json/products.json',
      )
      .json<Product[]>();
    return data;
  } catch (error) {
    console.error(error);
    throw new Error('Не удалось загрузить товары');
  }
}
