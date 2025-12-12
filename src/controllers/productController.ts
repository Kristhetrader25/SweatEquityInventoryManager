import { Request, Response } from 'express';
import { ProductRepository } from '../repositories/productRepository';
import { Product } from '../models/Product';

const repo = new ProductRepository();

export const getAllProducts = async (req: Request, res: Response) => {
  try {
    const products = await repo.findAll();
    res.json(products);
  } catch (err) {
    console.error('Error fetching products', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const getProductById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const product = await repo.findById(id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (err) {
    console.error('Error fetching product', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const createProduct = async (req: Request, res: Response) => {
  try {
    const productData = req.body as Product;
    // minimal validation (you can add more)
    if (!productData.name || !productData.size || !productData.color || !productData.price || !productData.stockQuantity || !productData.categoryId) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const created = await repo.create(productData);
    res.status(201).json(created);
  } catch (err) {
    console.error('Error creating product', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const updateProduct = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const productData = req.body as Product;

    const updated = await repo.update(id, productData);
    if (!updated) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(updated);
  } catch (err) {
    console.error('Error updating product', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const deleted = await repo.delete(id);
    if (!deleted) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.status(204).send();
  } catch (err) {
    console.error('Error deleting product', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};
