import { ZodError } from 'zod';

export function validateBody(schema) {
  return (req, res, next) => {
    try {
      req.body = schema.parse(req.body);
      next();
    } catch (e) {
      const z = e;
      res.status(400).json({ error: 'ValidationError', issues: z.flatten ? z.flatten() : String(z) });
    }
  };
}

export function validateQuery(schema) {
  return (req, res, next) => {
    try {
      req.query = schema.parse(req.query);
      next();
    } catch (e) {
      const z = e;
      res.status(400).json({ error: 'ValidationError', issues: z.flatten ? z.flatten() : String(z) });
    }
  };
}
