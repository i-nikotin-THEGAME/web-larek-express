import { ErrorRequestHandler } from 'express';
import mongoose from 'mongoose';
import {
  ApiError,
  BadRequestError,
  ConflictError,
  InternalServerError,
} from '../errors';

const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  // Если это уже наш подкласс ApiError
  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({ message: err.message });
  }

  // Ошибка проверки Mongoose
  if (err instanceof mongoose.Error.ValidationError) {
    const bad = new BadRequestError(err.message);
    return res.status(bad.statusCode).json({ message: bad.message });
  }

  // Ошибка дублирования ключа (уникального) от Mongo
  if (err instanceof Error && (err as Error).message.includes('E11000')) {
    const conf = new ConflictError('Duplicate key error');
    return res.status(conf.statusCode).json({ message: conf.message });
  }

  // Fallback
  const serverError = new InternalServerError();
  // don't leak original error details
  // log the original error to console for dev (can be replaced with logger)
  // eslint-disable-next-line no-console
  console.error(err);
  return res
    .status(serverError.statusCode)
    .json({ message: serverError.message });
};

export default errorHandler;
