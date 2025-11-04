import { Router } from 'express';
import createOrder from '../controllers/orderController';
import { validateOrderBody } from '../middlewares/validators';

const router = Router();

router.post('/', validateOrderBody, createOrder);

export default router;
