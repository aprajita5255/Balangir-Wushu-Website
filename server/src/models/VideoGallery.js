import mongoose from 'mongoose';

const videoSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    category: { type: String, trim: true },
    duration: { type: String, trim: true },
    description: { type: String, trim: true },
    poster: { type: String, trim: true },
    posterAlt: { type: String, trim: true },
    videoUrl: { type: String, trim: true },
    displayOrder: { type: Number, default: 0 },
  },
  { _id: false }
);

export const VideoGallery = mongoose.model('VideoGallery', videoSchema);
