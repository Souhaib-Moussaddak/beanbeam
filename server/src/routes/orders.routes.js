import { Router } from 'express';
import { createOrder } from '../controllers/orders.controller.js';
import { validateBody } from '../middleware/validate.js';
import { createOrderSchema } from '../validators/order.validator.js';

const router = Router();
router.post('/', validateBody(createOrderSchema), createOrder);
export default router;
