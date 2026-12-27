import mongoose from 'mongoose';

const socialLinkSchema = new mongoose.Schema(
  {
    platform: { type: String, required: true, trim: true },
    url: { type: String, required: true, trim: true },
    displayOrder: { type: Number, default: 0 },
    isVisible: { type: Boolean, default: true },
  },
  { timestamps: true }
);

socialLinkSchema.index({ platform: 1 }, { unique: true });

export const SocialLink = mongoose.model('SocialLink', socialLinkSchema);
