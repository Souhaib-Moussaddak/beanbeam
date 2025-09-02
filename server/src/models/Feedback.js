import { Schema, model } from 'mongoose';

const FeedbackSchema = new Schema(
  {
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true, trim: true },
    authorName: String
  },
  { timestamps: true }
);

export const Feedback = model('Feedback', FeedbackSchema);
