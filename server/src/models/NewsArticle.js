import mongoose from 'mongoose';

const newsArticleSchema = new mongoose.Schema(
  {
    headline: { type: String, required: true, trim: true },
    shortSummary: { type: String, required: true, trim: true },
    fullArticle: [
      {
        id: { type: String, trim: true },
        text: { type: String, trim: true },
      },
    ],
    mainPhoto: { type: String, trim: true },
    mainPhotoAlt: { type: String, trim: true },
    mainPhotoCaption: { type: String, trim: true },
    supportingMedia: [
      {
        src: { type: String, trim: true },
        alt: { type: String, trim: true },
        caption: { type: String, trim: true },
      },
    ],
    date: { type: String, required: true },
    category: { type: String, trim: true },
    categoryLabel: { type: String, trim: true },
    authorSource: { type: String, trim: true },
    featuredStory: { type: Boolean, default: false },
    placement: { type: String, trim: true },
    relatedSlugs: [{ type: String, trim: true }],
    slug: { type: String, required: true, trim: true, unique: true, lowercase: true },
    displayOrder: { type: Number, default: 0 },
    isVisible: { type: Boolean, default: true },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

newsArticleSchema.index({ slug: 1 }, { unique: true });
newsArticleSchema.index({ isVisible: 1, displayOrder: 1 });
newsArticleSchema.index({ category: 1 });

export const NewsArticle = mongoose.model('NewsArticle', newsArticleSchema);
