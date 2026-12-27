import mongoose from 'mongoose';

const memberSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    position: { type: String, required: true, trim: true },
    group: { type: String, trim: true },
    shortRoleLine: { type: String, trim: true },
    photo: { type: String, trim: true },
    photoAlt: { type: String, trim: true },
    badge: { type: String, trim: true },
    designation: { type: String, trim: true },
    bio: { type: String, trim: true },
    role: { type: String, trim: true },
    experience: { type: String, trim: true },
    contributions: { type: String, trim: true },
    slug: { type: String, required: true, trim: true, unique: true, lowercase: true },
    displayOrder: { type: Number, default: 0 },
    isVisible: { type: Boolean, default: true },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

memberSchema.index({ slug: 1 }, { unique: true });
memberSchema.index({ isVisible: 1, displayOrder: 1 });

export const Member = mongoose.model('Member', memberSchema);
