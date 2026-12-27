import mongoose from 'mongoose';

const liveUpdateSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    content: { type: String, required: true, trim: true },
    date: { type: String, required: true },
    displayOrder: { type: Number, default: 0 },
    isVisible: { type: Boolean, default: true },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

liveUpdateSchema.index({ isVisible: 1, displayOrder: 1 });

export const LiveUpdate = mongoose.model('LiveUpdate', liveUpdateSchema);
