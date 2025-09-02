import { Types } from 'mongoose';
import { Product } from '../models/Product.js';
import { Order } from '../models/Order.js';

const TAX_RATE = Number(process.env.TAX_RATE ?? 0.1);

function makeOrderCode() {
  const ts = new Date();
  const y = ts.getFullYear().toString().slice(-2);
  const m = String(ts.getMonth() + 1).padStart(2, '0');
  const d = String(ts.getDate()).padStart(2, '0');
  const sfx = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `BB-${y}${m}${d}-${sfx}`;
}

export async function createOrder(req, res) {
  const payload = req.body;

  const itemsResolved = [];
  for (const it of payload.items) {
    if (!Types.ObjectId.isValid(it.productId)) {
      return res.status(400).json({ error: 'InvalidProductId', productId: it.productId });
    }
    const prod = await Product.findById(it.productId).lean();
    if (!prod || !prod.isAvailable) {
      return res.status(400).json({ error: 'ProductUnavailable', productId: it.productId });
    }

    let unitPrice = prod.basePrice;
    let chosenSize;
    if (it.size) {
      const size = prod.sizes.find((s) => s.label.toLowerCase() === it.size.toLowerCase());
      if (!size) return res.status(400).json({ error: 'InvalidSize', productId: it.productId });
      unitPrice += size.priceDelta;
      chosenSize = size.label;
    }

    const chosenOptions = [];
    if (it.options && it.options.length) {
      for (const label of it.options) {
        const normalized = label.toLowerCase();
        const foundOpt = prod.options.find((o) =>
          o.choices.some((c) => c.label.toLowerCase() === normalized)
        );
        if (!foundOpt) return res.status(400).json({ error: 'InvalidOption', choice: label });
        const choice = foundOpt.choices.find((c) => c.label.toLowerCase() === normalized);
        unitPrice += choice.priceDelta;
        chosenOptions.push(choice.label);
      }
    }

    const quantity = it.quantity;
    const lineTotal = Math.round(unitPrice * quantity * 100) / 100;

    itemsResolved.push({
      productId: prod._id,
      name: prod.name,
      unitPrice: Math.round(unitPrice * 100) / 100,
      quantity,
      size: chosenSize,
      options: chosenOptions.length ? chosenOptions : undefined,
      lineTotal
    });
  }

  const subtotal = Math.round(itemsResolved.reduce((s, i) => s + i.lineTotal, 0) * 100) / 100;
  const tax = Math.round(subtotal * TAX_RATE * 100) / 100;
  const total = Math.round((subtotal + tax) * 100) / 100;

  const order = await Order.create({
    orderCode: makeOrderCode(),
    items: itemsResolved,
    subtotal,
    tax,
    total,
    customer: payload.customer,
    status: 'received'
  });

  res.status(201).json(order);
}
