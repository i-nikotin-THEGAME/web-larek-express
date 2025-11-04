import { Router } from 'express';
import { createProduct, getProducts, getProductById } from '../controllers/productController';
import { validateObjectId, validateProductBody } from '../middlewares/validators';

const router = Router();

router.get('/', getProducts);
router.get('/:id', validateObjectId, getProductById);
router.post('/', validateProductBody, createProduct);

export default router;
