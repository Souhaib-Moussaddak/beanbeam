import { Router } from 'express';
import { runSeed } from '../controllers/seed.controller.js';

const router = Router();
router.post('/_seed', (req, res) => {
  if (process.env.NODE_ENV === 'production') return res.status(403).json({ error: 'Forbidden' });
  return runSeed(req, res);
});

export default router;
