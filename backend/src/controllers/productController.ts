import { Request, Response, NextFunction } from 'express';
import { Error as MongooseError } from 'mongoose';
import Product from '../models/product';
import { BadRequestError, ConflictError, NotFoundError } from '../errors';

export const createProduct = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const {
      title,
      image,
      category,
      description,
      price,
    } = req.body;

    const product = await Product.create({
      title,
      image,
      category,
      description,
      price,
    });
    return res.status(201).json(product);
  } catch (err) {
    // ошибка дубликата ключа от MongoDB
    if (err instanceof Error && (err as Error).message.includes('E11000')) {
      return next(new ConflictError('Название продукта должно быть уникальным.'));
    }
    if (err instanceof MongooseError.ValidationError) {
      return next(new BadRequestError(err.message));
    }
    return next(err);
  }
};

export const getProducts = async (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const products = await Product.find({});
    const result = {
      total: products.length,
      items: products,
    };
    return res.json(result);
  } catch (err) {
    return next(err);
  }
};

export const getProductById = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);
    if (!product) {
      return next(new NotFoundError('Продукт не найден'));
    }
    return res.json(product);
  } catch (err) {
    return next(err);
  }
};
