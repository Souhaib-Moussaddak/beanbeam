import { z } from 'zod';

export const createOrderSchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.string().min(1),
        quantity: z.number().int().min(1).max(20),
        size: z.string().min(1).optional(),
        options: z.array(z.string().min(1)).optional()
      })
    )
    .min(1),
  customer: z.object({
    name: z.string().min(1).max(80),
    phone: z.string().min(6).max(20).regex(/^[0-9+\-\s()]+$/, 'Invalid phone'),
    mode: z.enum(['Takeaway', 'On-site'])
  })
});
