import mongoose from 'mongoose';

const siteSettingSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, trim: true },
    value: { type: mongoose.Schema.Types.Mixed, required: true },
    category: {
      type: String,
      enum: ['branding', 'theme', 'layout', 'typography', 'home', 'global'],
      default: 'global',
    },
    isPlatformOnly: { type: Boolean, default: false },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

siteSettingSchema.index({ key: 1 }, { unique: true });
siteSettingSchema.index({ category: 1 });

export const SiteSetting = mongoose.model('SiteSetting', siteSettingSchema);
