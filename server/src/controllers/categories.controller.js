import { Category } from '../models/Category.js';

export async function listCategories(_req, res) {
  const cats = await Category.find().sort({ name: 1 }).lean();
  res.json(cats);
}
