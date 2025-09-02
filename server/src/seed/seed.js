import 'dotenv/config';
import { connectDB } from '../lib/db.js';
import { Category } from '../models/Category.js';
import { Product } from '../models/Product.js';

function slugify(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

const IMG = {
  coffee:
    'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1200&auto=format',
  tea: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1200&auto=format',
  pastry: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?q=80&w=1200&auto=format'
};

async function run() {
  await connectDB();

  console.log('[seed] clearing collections...');
  await Promise.all([Product.deleteMany({}), Category.deleteMany({})]);

  console.log('[seed] creating categories...');
  const cats = await Category.insertMany([
    { name: 'Coffee', slug: 'coffee', description: 'Espresso-based & brews', image: IMG.coffee },
    { name: 'Tea', slug: 'tea', description: 'Herbal and classic teas', image: IMG.tea },
    { name: 'Pastries', slug: 'pastries', description: 'Freshly baked daily', image: IMG.pastry }
  ]);

  const map = Object.fromEntries(cats.map((c) => [c.slug, c._id]));

  const commonSizes = [
    { label: 'Small', priceDelta: 0 },
    { label: 'Medium', priceDelta: 0.5 },
    { label: 'Large', priceDelta: 1 }
  ];
  const milkOptions = [
    { name: 'Milk', choices: [{ label: 'Whole', priceDelta: 0 }, { label: 'Oat', priceDelta: 0.5 }, { label: 'Almond', priceDelta: 0.5 }] }
  ];
  const sugarOptions = [{ name: 'Sugar', choices: [{ label: 'No Sugar', priceDelta: 0 }, { label: '1 tsp', priceDelta: 0 }, { label: '2 tsp', priceDelta: 0 }] }];
  const extras = [{ name: 'Extra', choices: [{ label: 'Extra Shot', priceDelta: 0.8 }, { label: 'Whipped Cream', priceDelta: 0.5 }] }];

  console.log('[seed] creating products...');
  const products = [
    // Coffee (6)
    { name: 'Espresso', basePrice: 2.2, cat: 'coffee', sizes: commonSizes, options: [...sugarOptions, ...extras] },
    { name: 'Americano', basePrice: 2.5, cat: 'coffee', sizes: commonSizes, options: [...sugarOptions] },
    { name: 'Cappuccino', basePrice: 3.2, cat: 'coffee', sizes: commonSizes, options: [...milkOptions, ...sugarOptions, ...extras] },
    { name: 'Latte', basePrice: 3.4, cat: 'coffee', sizes: commonSizes, options: [...milkOptions, ...sugarOptions, ...extras] },
    { name: 'Mocha', basePrice: 3.8, cat: 'coffee', sizes: commonSizes, options: [...milkOptions, ...extras] },
    { name: 'Cold Brew', basePrice: 3.0, cat: 'coffee', sizes: commonSizes, options: [...sugarOptions] },

    // Tea (4)
    { name: 'Green Tea', basePrice: 2.0, cat: 'tea', sizes: commonSizes, options: [...sugarOptions] },
    { name: 'Black Tea', basePrice: 2.0, cat: 'tea', sizes: commonSizes, options: [...sugarOptions] },
    { name: 'Chai Latte', basePrice: 3.2, cat: 'tea', sizes: commonSizes, options: [...milkOptions, ...sugarOptions] },
    { name: 'Mint Tea', basePrice: 2.0, cat: 'tea', sizes: commonSizes, options: [...sugarOptions] },

    // Pastries (3)
    { name: 'Croissant', basePrice: 2.2, cat: 'pastries', sizes: [{ label: 'Standard', priceDelta: 0 }], options: [] },
    { name: 'Chocolate Muffin', basePrice: 2.5, cat: 'pastries', sizes: [{ label: 'Standard', priceDelta: 0 }], options: [] },
    { name: 'Cinnamon Roll', basePrice: 2.8, cat: 'pastries', sizes: [{ label: 'Standard', priceDelta: 0 }], options: [] }
  ];

  await Product.insertMany(
    products.map((p) => ({
      name: p.name,
      slug: slugify(p.name),
      categoryId: map[p.cat],
      basePrice: p.basePrice,
      image: p.cat === 'coffee' ? IMG.coffee : p.cat === 'tea' ? IMG.tea : IMG.pastry,
      sizes: p.sizes,
      options: p.options,
      isAvailable: true
    }))
  );

  console.log('[seed] done.');
  process.exit(0);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
