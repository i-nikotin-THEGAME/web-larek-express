import { celebrate, Joi, Segments } from 'celebrate';
import mongoose from 'mongoose';

const objectIdValidator = Joi.string().custom((value, helpers) => {
  if (!mongoose.Types.ObjectId.isValid(value)) {
    return helpers.error('any.invalid');
  }
  return value;
}, 'ObjectId validation');

export const validateProductBody = celebrate({
  [Segments.BODY]: Joi.object().keys({
    title: Joi.string().min(2).max(30).required(),
    image: Joi.object().keys({
      fileName: Joi.string().required(),
      originalName: Joi.string().required(),
    }).required(),
    category: Joi.string().required(),
    description: Joi.string().allow('', null),
    price: Joi.number().allow(null),
  }),
});

export const validateObjectId = celebrate({
  [Segments.PARAMS]: Joi.object().keys({
    id: objectIdValidator.required(),
  }),
});

export const validateOrderBody = celebrate({
  [Segments.BODY]: Joi.object().keys({
    payment: Joi.string().valid('card', 'online').required(),
    email: Joi.string().email().required(),
    phone: Joi.string().required(),
    address: Joi.string().required(),
    total: Joi.number().required(),
    items: Joi.array().items(objectIdValidator).min(1).required(),
  }),
});

export default {
  validateProductBody,
  validateObjectId,
  validateOrderBody,
};
