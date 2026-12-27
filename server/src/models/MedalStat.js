import mongoose from 'mongoose';

const medalStatSchema = new mongoose.Schema(
  {
    level: {
      type: String,
      enum: ['state', 'national', 'international', 'district'],
      required: true,
    },
    gold: { type: Number, default: 0 },
    silver: { type: Number, default: 0 },
    bronze: { type: Number, default: 0 },
    updatedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

export const MedalStat = mongoose.model('MedalStat', medalStatSchema);
