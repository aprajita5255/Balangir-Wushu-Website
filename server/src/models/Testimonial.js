import mongoose from 'mongoose';

const testimonialSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    role: { type: String, trim: true },
    category: { type: String, trim: true },
    categoryLabel: { type: String, trim: true },
    quote: { type: String, required: true, trim: true },
    story: { type: String, trim: true },
    photo: { type: String, trim: true },
    photoAlt: { type: String, trim: true },
    status: { type: String, trim: true },
    displayOrder: { type: Number, default: 0 },
    isVisible: { type: Boolean, default: true },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

testimonialSchema.index({ isVisible: 1, displayOrder: 1 });
testimonialSchema.index({ category: 1 });

export const Testimonial = mongoose.model('Testimonial', testimonialSchema);
