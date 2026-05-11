import apiClient from './apiClient';

export interface Product {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  category: string;
}

export const getProducts = async (): Promise<Product[]> => {
  const response = await apiClient.get('/products');
  return response.data.products;
};
