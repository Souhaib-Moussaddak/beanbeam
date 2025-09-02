import { Router } from 'express';
import categories from './categories.routes.js';
import products from './products.routes.js';
import orders from './orders.routes.js';
import feedback from './feedback.routes.js';
import messages from './messages.routes.js';

const router = Router();
router.use('/categories', categories);
router.use('/products', products);
router.use('/orders', orders);
router.use('/feedback', feedback);
router.use('/messages', messages);

export default router;
