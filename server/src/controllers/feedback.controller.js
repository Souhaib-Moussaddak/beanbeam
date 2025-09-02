import { Feedback } from '../models/Feedback.js';

export async function createFeedback(req, res) {
  const fb = await Feedback.create(req.body);
  res.status(201).json(fb);
}

export async function listFeedback(req, res) {
  const { page = 1, limit = 10 } = req.query;
  const p = Number(page);
  const l = Number(limit);
  const [items, count] = await Promise.all([
    Feedback.find().sort({ createdAt: -1 }).skip((p - 1) * l).limit(l).lean(),
    Feedback.countDocuments()
  ]);
  res.json({ items, page: p, limit: l, total: count });
}
