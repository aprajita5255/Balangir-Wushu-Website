import mongoose from 'mongoose';

const albumMediaSchema = new mongoose.Schema(
  {
    src: { type: String, required: true, trim: true },
    alt: { type: String, trim: true },
    caption: { type: String, trim: true },
    wide: { type: Boolean, default: false },
    cloudinaryPublicId: { type: String, trim: true },
    displayOrder: { type: Number, default: 0 },
  },
  { _id: false }
);

const galleryAlbumSchema = new mongoose.Schema(
  {
    albumName: { type: String, required: true, trim: true },
    category: { type: String, trim: true },
    shortDescription: { type: String, trim: true },
    coverPhoto: { type: String, trim: true },
    coverPhotoAlt: { type: String, trim: true },
    albumDate: { type: String, trim: true },
    featuredAlbum: { type: Boolean, default: false },
    photoCountLabel: { type: String, trim: true },
    mediaItems: [albumMediaSchema],
    slug: { type: String, required: true, trim: true, unique: true, lowercase: true },
    displayOrder: { type: Number, default: 0 },
    isVisible: { type: Boolean, default: true },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

galleryAlbumSchema.index({ slug: 1 }, { unique: true });
galleryAlbumSchema.index({ isVisible: 1, displayOrder: 1 });
galleryAlbumSchema.index({ category: 1 });

export const GalleryAlbum = mongoose.model('GalleryAlbum', galleryAlbumSchema);
