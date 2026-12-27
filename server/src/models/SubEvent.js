import mongoose from 'mongoose';

const subEventSchema = new mongoose.Schema(
  {
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Event',
      required: true,
    },
    name: { type: String, required: true, trim: true },
    dateLabel: { type: String, trim: true },
    schedule: { type: String, trim: true },
    description: { type: String, trim: true },
    photo: { type: String, trim: true },
    photoAlt: { type: String, trim: true },
    displayOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

subEventSchema.index({ event: 1 });

export const SubEvent = mongoose.model('SubEvent', subEventSchema);
