import { Request, Response } from 'express';
import { CategoryRepository } from '../repositories/categoryRepository';
import { Category } from '../models/Category';

const repo = new CategoryRepository();

export const getAllCategories = async (req: Request, res: Response) => {
  try {
    const categories = await repo.findAll();
    res.json(categories);
  } catch (err) {
    console.error('Error fetching categories', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const getCategoryById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const category = await repo.findById(id);
    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }
    res.json(category);
  } catch (err) {
    console.error('Error fetching category', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const createCategory = async (req: Request, res: Response) => {
  try {
    const categoryData = req.body as Category;

    if (!categoryData.name) {
      return res.status(400).json({ message: 'Name is required' });
    }

    const created = await repo.create(categoryData);
    res.status(201).json(created);
  } catch (err) {
    console.error('Error creating category', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const updateCategory = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const categoryData = req.body as Category;

    if (!categoryData.name) {
      return res.status(400).json({ message: 'Name is required' });
    }

    const updated = await repo.update(id, categoryData);
    if (!updated) {
      return res.status(404).json({ message: 'Category not found' });
    }

    res.json(updated);
  } catch (err) {
    console.error('Error updating category', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const deleteCategory = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const deleted = await repo.delete(id);

    if (!deleted) {
      return res.status(404).json({ message: 'Category not found or in use' });
    }

    res.status(204).send();
  } catch (err: any) {
    // handle foreign key constraint (if a category is used by products)
    console.error('Error deleting category', err);
    res.status(500).json({ message: 'Unable to delete category (may be in use by products)' });
  }
};
