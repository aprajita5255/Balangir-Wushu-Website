import mongoose from 'mongoose';

const quickNavCardSchema = new mongoose.Schema(
  {
    cardTitle: { type: String, required: true, trim: true },
    shortDescription: { type: String, trim: true },
    cardImage: { type: String, trim: true },
    cardImageAlt: { type: String, trim: true },
    cardLink: { type: String, trim: true },
    displayOrder: { type: Number, default: 0 },
    isVisible: { type: Boolean, default: true },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

quickNavCardSchema.index({ isVisible: 1, displayOrder: 1 });

export const QuickNavCard = mongoose.model('QuickNavCard', quickNavCardSchema);
