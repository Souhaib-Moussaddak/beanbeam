import { Router } from 'express';
import { listProducts, getProductBySlug } from '../controllers/products.controller.js';

const router = Router();
router.get('/', listProducts);          // ?category=slug&q=term
router.get('/:slug', getProductBySlug);
export default router;
