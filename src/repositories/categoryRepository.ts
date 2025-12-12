import { pool } from '../db';
import { Category } from '../models/Category';

export class CategoryRepository {
  async findAll(): Promise<Category[]> {
    const [rows] = await pool.query('SELECT * FROM category');
    return rows as Category[];
  }

  async findById(id: number): Promise<Category | null> {
    const [rows] = await pool.query('SELECT * FROM category WHERE category_id = ?', [id]);
    const categories = rows as Category[];
    return categories.length ? categories[0] : null;
  }

  async create(category: Category): Promise<Category> {
    const { name, description } = category;

    const [result] = await pool.query(
      'INSERT INTO category (name, description) VALUES (?, ?)',
      [name, description ?? null]
    );

    const insertResult = result as any;
    const categoryId = insertResult.insertId as number;

    return { ...category, categoryId };
  }

  async update(id: number, category: Category): Promise<Category | null> {
    const existing = await this.findById(id);
    if (!existing) return null;

    const { name, description } = category;

    await pool.query(
      'UPDATE category SET name = ?, description = ? WHERE category_id = ?',
      [name, description ?? null, id]
    );

    return { ...category, categoryId: id };
  }

  async delete(id: number): Promise<boolean> {
    const [result] = await pool.query(
      'DELETE FROM category WHERE category_id = ?',
      [id]
    );
    const deleteResult = result as any;
    return deleteResult.affectedRows > 0;
  }
}
