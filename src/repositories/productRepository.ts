import { pool } from '../db';
import { Product } from '../models/Product';

export class ProductRepository {
  async findAll(): Promise<Product[]> {
    const [rows] = await pool.query('SELECT * FROM product');
    return rows as Product[];
  }

  async findById(id: number): Promise<Product | null> {
    const [rows] = await pool.query('SELECT * FROM product WHERE product_id = ?', [id]);
    const products = rows as Product[];
    return products.length ? products[0] : null;
  }

  async create(product: Product): Promise<Product> {
    const {
      name,
      description,
      size,
      color,
      price,
      stockQuantity,
      releaseDate,
      themeTagline,
      categoryId
    } = product;

    const [result] = await pool.query(
      `INSERT INTO product
       (name, description, size, color, price, stock_quantity, release_date, theme_tagline, category_id)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [name, description ?? null, size, color, price, stockQuantity, releaseDate ?? null, themeTagline ?? null, categoryId]
    );

    const insertResult = result as any;
    const productId = insertResult.insertId as number;
    return { ...product, productId };
  }

  async update(id: number, product: Product): Promise<Product | null> {
    const existing = await this.findById(id);
    if (!existing) return null;

    const {
      name,
      description,
      size,
      color,
      price,
      stockQuantity,
      releaseDate,
      themeTagline,
      categoryId
    } = product;

    await pool.query(
      `UPDATE product
       SET name = ?, description = ?, size = ?, color = ?, price = ?,
           stock_quantity = ?, release_date = ?, theme_tagline = ?, category_id = ?
       WHERE product_id = ?`,
      [name, description ?? null, size, color, price, stockQuantity, releaseDate ?? null, themeTagline ?? null, categoryId, id]
    );

    return { ...product, productId: id };
  }

  async delete(id: number): Promise<boolean> {
    const [result] = await pool.query('DELETE FROM product WHERE product_id = ?', [id]);
    const deleteResult = result as any;
    return deleteResult.affectedRows > 0;
  }
}
