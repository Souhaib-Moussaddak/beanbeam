import { Product } from '../models/Product.js';
import { Category } from '../models/Category.js';

export async function listProducts(req, res) {
  const { category, q } = req.query;

  const filter = { isAvailable: true };
  if (category) {
    const cat = await Category.findOne({ slug: String(category).toLowerCase() }).lean();
    if (cat) filter.categoryId = cat._id;
    else return res.json([]);
  }
  if (q) {
    const rx = new RegExp(String(q), 'i');
    filter.$or = [{ name: rx }, { slug: rx }];
  }

  const items = await Product.find(filter).sort({ createdAt: -1 }).lean();
  res.json(items);
}

export async function getProductBySlug(req, res) {
  const { slug } = req.params;
  const item = await Product.findOne({ slug: slug.toLowerCase() }).lean();
  if (!item) return res.status(404).json({ error: 'NotFound' });
  res.json(item);
}
