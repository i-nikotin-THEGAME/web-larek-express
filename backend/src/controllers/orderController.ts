import { Request, Response, NextFunction } from 'express';
import validator from 'validator';
import { faker } from '@faker-js/faker';
import Product from '../models/product';
import { BadRequestError, InternalServerError } from '../errors';

type CreateOrderBody = {
  payment: 'card' | 'online';
  email: string;
  phone: string;
  address: string;
  total: number;
  items: string[];
};

const createOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const body = req.body as CreateOrderBody;

    const {
      items,
      total,
      payment,
      email,
      phone,
      address,
    } = body || {};

    if (!Array.isArray(items) || items.length === 0) {
      return next(new BadRequestError('требуется массив идентификаторов продуктов'));
    }

    if (typeof total !== 'number' || Number.isNaN(total)) {
      return next(new BadRequestError('требуется общая сумма и она должна быть числом'));
    }

    if (!payment || (payment !== 'card' && payment !== 'online')) {
      return next(new BadRequestError('способ оплат должен быть наличными или онлайн'));
    }

    if (!email || !validator.isEmail(email)) {
      return next(new BadRequestError('требуется адрес электронной почты и он должен быть действительным'));
    }

    if (!phone || typeof phone !== 'string') {
      return next(new BadRequestError('требуется телефон'));
    }

    if (!address || typeof address !== 'string') {
      return next(new BadRequestError('требуется адрес'));
    }

    let computedTotal = 0;

    try {
      // Получаем все продукты параллельно
      const products = await Promise.all(
        items.map((id) => {
          if (!id || typeof id !== 'string') {
            throw new Error('каждый id товара должен быть строкой');
          }
          return Product.findById(id).lean();
        }),
      );

      // Проверяем каждый продукт
      products.forEach((product, index) => {
        if (!product) {
          throw new Error(`продукт с id ${items[index]} не найден`);
        }
        if (product.price === null || product.price === undefined) {
          throw new Error(
            `продукт с id ${items[index]} не доступен для продажи`,
          );
        }
        computedTotal += Number(product.price);
      });
    } catch (error) {
      if (error instanceof Error) {
        return next(new BadRequestError(error.message));
      }
      return next(new InternalServerError('Произошла неизвестная ошибка'));
    }

    if (computedTotal !== total) {
      return next(new BadRequestError('общая сумма не совпадает'));
    }

    const id = faker.string.uuid();
    return res.status(201).json({ id, total });
  } catch (err) {
    return next(err);
  }
};

export default createOrder;
