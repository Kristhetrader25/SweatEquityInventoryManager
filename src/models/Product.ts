export interface Product {
  productId?: number; // optional when creating
  name: string;
  description?: string;
  size: string;
  color: string;
  price: number;
  stockQuantity: number;
  releaseDate?: string; // store as ISO date string
  themeTagline?: string;
  categoryId: number;
}
