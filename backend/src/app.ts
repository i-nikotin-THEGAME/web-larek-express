import path from 'path';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import { errors as celebrateErrors } from 'celebrate';
import config from './config';
import { productsRouter, orderRouter } from './routes';
import { requestLogger, errorLogger } from './middlewares/logger';
import errorHandler from './middlewares/errorHandler';
import { NotFoundError } from './errors';

const app = express();
app.use(express.json());
app.use(cors({ origin: config.ORIGIN_ALLOW }));
app.use(express.static(path.join(__dirname, 'public')));

mongoose
  .connect(`${config.DB_ADDRESS}`)
  .then(() => {
    // Логирование запросов
    app.use(requestLogger);

    // Подключаем роуты после успешного соединения с БД
    app.use('/product', productsRouter);
    app.use('/order', orderRouter);

    // 404 для несуществующих роутов
    app.use('*', (_req, _res, next) => next(new NotFoundError('Роут не найден')));

    // Логирование ошибок
    app.use(errorLogger);

    // celebrate валидация ошибок
    app.use(celebrateErrors());

    // Централизованный обработчик ошибок
    app.use(errorHandler);

    app.listen(config.PORT, () => {
      // eslint-disable-next-line no-console
      console.log(`Server is running on port ${config.PORT}`);
    });
  })
  .catch((err) => {
    // eslint-disable-next-line no-console
    console.error('Error connecting to weblarek:', err);
  });

export default app;
