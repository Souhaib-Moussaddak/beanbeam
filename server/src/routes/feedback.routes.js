import { Router } from 'express';
import { createFeedback, listFeedback } from '../controllers/feedback.controller.js';
import { validateBody, validateQuery } from '../middleware/validate.js';
import { createFeedbackSchema, listFeedbackSchema } from '../validators/feedback.validator.js';

const router = Router();
router.post('/', validateBody(createFeedbackSchema), createFeedback);
router.get('/', validateQuery(listFeedbackSchema), listFeedback);
export default router;
