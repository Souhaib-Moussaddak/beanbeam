import { Router } from 'express';
import { createMessage } from '../controllers/messages.controller.js';
import { validateBody } from '../middleware/validate.js';
import { createMessageSchema } from '../validators/message.validator.js';

const router = Router();
router.post('/', validateBody(createMessageSchema), createMessage);
export default router;
