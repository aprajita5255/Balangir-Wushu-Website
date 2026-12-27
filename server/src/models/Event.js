import mongoose from 'mongoose';

const subEventSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    dateLabel: { type: String, trim: true },
    schedule: { type: String, trim: true },
    description: { type: String, trim: true },
    photo: { type: String, trim: true },
    photoAlt: { type: String, trim: true },
    displayOrder: { type: Number, default: 0 },
  },
  { _id: false }
);

const eventSchema = new mongoose.Schema(
  {
    eventName: { type: String, required: true, trim: true },
    cardTitle: { type: String, trim: true },
    eventType: { type: String, trim: true },
    startDate: { type: String, required: true },
    endDate: { type: String, required: true },
    venue: { type: String, trim: true },
    venueAddress: { type: String, trim: true },
    shortDescription: { type: String, trim: true },
    aboutEvent: [
      {
        id: { type: String, trim: true },
        text: { type: String, trim: true },
      },
    ],
    poster: { type: String, trim: true },
    posterAlt: { type: String, trim: true },
    featuredEvent: { type: Boolean, default: false },
    highlights: [
      {
        icon: { type: String, trim: true },
        title: { type: String, trim: true },
        description: { type: String, trim: true },
      },
    ],
    subEvents: [subEventSchema],
    gallery: [
      {
        src: { type: String, trim: true },
        alt: { type: String, trim: true },
        caption: { type: String, trim: true },
      },
    ],
    relatedSlugs: [{ type: String, trim: true }],
    slug: { type: String, required: true, trim: true, unique: true, lowercase: true },
    displayOrder: { type: Number, default: 0 },
    isVisible: { type: Boolean, default: true },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

eventSchema.index({ slug: 1 }, { unique: true });
eventSchema.index({ isVisible: 1, displayOrder: 1 });
eventSchema.index({ startDate: 1, endDate: 1 });

export const Event = mongoose.model('Event', eventSchema);
