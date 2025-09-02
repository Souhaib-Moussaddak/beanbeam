import { z } from 'zod';

export const createMessageSchema = z.object({
  name: z.string().min(1).max(80),
  email: z.string().email(),
  message: z.string().min(3).max(1000)
});
