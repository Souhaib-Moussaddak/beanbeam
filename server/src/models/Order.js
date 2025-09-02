import { Schema, model } from 'mongoose';

const OrderItemSchema = new Schema(
  {
    productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
    name: { type: String, required: true },
    unitPrice: { type: Number, required: true },
    quantity: { type: Number, required: true, min: 1 },
    size: String,
    options: [String],
    lineTotal: { type: Number, required: true }
  },
  { _id: false }
);

const OrderSchema = new Schema(
  {
    orderCode: { type: String, required: true, unique: true, index: true },
    items: { type: [OrderItemSchema], required: true },
    subtotal: { type: Number, required: true },
    tax: { type: Number, required: true },
    total: { type: Number, required: true },
    customer: {
      name: { type: String, required: true },
      phone: { type: String, required: true },
      mode: { type: String, enum: ['Takeaway', 'On-site'], required: true }
    },
    status: { type: String, enum: ['received', 'preparing', 'ready'], default: 'received' }
  },
  { timestamps: true }
);

export const Order = model('Order', OrderSchema);
