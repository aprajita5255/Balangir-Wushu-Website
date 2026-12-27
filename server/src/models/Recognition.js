import mongoose from 'mongoose';

const recognitionSchema = new mongoose.Schema(
  {
    code: { type: String, trim: true },
    subtitle: { type: String, trim: true },
    type: { type: String, trim: true },
    organisationName: { type: String, required: true, trim: true },
    shortDescription: { type: String, trim: true },
    displayOrder: { type: Number, default: 0 },
    isVisible: { type: Boolean, default: true },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

recognitionSchema.index({ isVisible: 1, displayOrder: 1 });

export const Recognition = mongoose.model('Recognition', recognitionSchema);
