import mongoose from 'mongoose';

const homeHeroSchema = new mongoose.Schema(
  {
    smallTopLine: { type: String, trim: true },
    mainHeadingLine1: { type: String, trim: true },
    mainHeadingLine2: { type: String, trim: true },
    introduction: { type: String, trim: true },
    mainButtonText: { type: String, trim: true },
    mainButtonLink: { type: String, trim: true },
    secondButtonText: { type: String, trim: true },
    secondButtonLink: { type: String, trim: true },
    heroImage: { type: String, trim: true },
    heroImageAlt: { type: String, trim: true },
    isVisible: { type: Boolean, default: true },
    displayOrder: { type: Number, default: 1 },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

homeHeroSchema.index({ isVisible: 1 });

export const HomeHero = mongoose.model('HomeHero', homeHeroSchema);
