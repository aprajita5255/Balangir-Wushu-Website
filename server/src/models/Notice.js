import mongoose from 'mongoose';

const noticeSchema = new mongoose.Schema(
  {
    noticeTitle: { type: String, required: true, trim: true },
    noticeDetails: { type: String, required: true, trim: true },
    dateIssued: { type: String, required: true },
    lastDate: { type: String, required: true },
    noticeType: { type: String, trim: true },
    importance: { type: String, enum: ['Important', 'Normal'], default: 'Normal' },
    websiteStatus: { type: String, trim: true },
    buttonText: { type: String, trim: true },
    buttonLink: { type: String, trim: true },
    displayOrder: { type: Number, default: 0 },
    isVisible: { type: Boolean, default: true },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

noticeSchema.index({ isVisible: 1, displayOrder: 1 });
noticeSchema.index({ lastDate: 1 });

export const Notice = mongoose.model('Notice', noticeSchema);
