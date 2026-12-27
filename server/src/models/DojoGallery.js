import mongoose from 'mongoose';

const dojoGallerySchema = new mongoose.Schema(
  {
    dojo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Dojo',
      required: true,
    },
    type: { type: String, trim: true },
    src: { type: String, trim: true },
    caption: { type: String, trim: true },
    displayOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

dojoGallerySchema.index({ dojo: 1 });

export const DojoGallery = mongoose.model('DojoGallery', dojoGallerySchema);
