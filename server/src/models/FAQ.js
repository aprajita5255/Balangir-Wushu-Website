import mongoose from 'mongoose';

const faqSchema = new mongoose.Schema(
  {
    question: { type: String, required: true, trim: true },
    answer: { type: String, required: true, trim: true },
    category: { type: String, trim: true },
    displayOrder: { type: Number, default: 0 },
    featured: { type: Boolean, default: false },
    isVisible: { type: Boolean, default: true },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

faqSchema.index({ isVisible: 1, displayOrder: 1 });
faqSchema.index({ category: 1 });

export const FAQ = mongoose.model('FAQ', faqSchema);
