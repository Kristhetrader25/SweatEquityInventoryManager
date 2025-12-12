export interface Product {
  productId?: number; 
  name: string;
  description?: string;
  size: string;
  color: string;
  price: number;
  stockQuantity: number;
  releaseDate?: string; 
  themeTagline?: string;
  categoryId: number;
}
