import { Schema, model } from 'mongoose';

const SizeSchema = new Schema(
  {
    label: { type: String, required: true },
    priceDelta: { type: Number, required: true, default: 0 }
  },
  { _id: false }
);

const ChoiceSchema = new Schema(
  {
    label: { type: String, required: true },
    priceDelta: { type: Number, required: true, default: 0 }
  },
  { _id: false }
);

const OptionSchema = new Schema(
  {
    name: { type: String, required: true },
    choices: { type: [ChoiceSchema], default: [] }
  },
  { _id: false }
);

const ProductSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, index: true },
    categoryId: { type: Schema.Types.ObjectId, ref: 'Category', required: true, index: true },
    basePrice: { type: Number, required: true },
    image: String,
    sizes: { type: [SizeSchema], default: [] },
    options: { type: [OptionSchema], default: [] },
    isAvailable: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export const Product = model('Product', ProductSchema);
