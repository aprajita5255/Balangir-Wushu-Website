import mongoose from 'mongoose';

const dojoTestimonialSchema = new mongoose.Schema(
  {
    dojo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Dojo',
      required: true,
    },
    name: { type: String, required: true, trim: true },
    role: { type: String, trim: true },
    quote: { type: String, required: true, trim: true },
    photo: { type: String, trim: true },
    displayOrder: { type: Number, default: 0 },
    isVisible: { type: Boolean, default: true },
  },
  { timestamps: true }
);

dojoTestimonialSchema.index({ dojo: 1 });
dojoTestimonialSchema.index({ isVisible: 1 });

export const DojoTestimonial = mongoose.model('DojoTestimonial', dojoTestimonialSchema);
