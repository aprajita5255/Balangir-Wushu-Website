import mongoose from 'mongoose';

const brochureSchema = new mongoose.Schema(
  {
    sectionHeading: { type: String, trim: true },
    brochureTitle: { type: String, trim: true },
    shortDescription: { type: String, trim: true },
    coverPhoto: { type: String, trim: true },
    coverPhotoAlt: { type: String, trim: true },
    brochureFileLink: { type: String, trim: true },
    buttonText: { type: String, trim: true },
    isVisible: { type: Boolean, default: true },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

export const Brochure = mongoose.model('Brochure', brochureSchema);
