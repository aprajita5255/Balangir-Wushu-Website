import mongoose from 'mongoose';

const achievementSchema = new mongoose.Schema(
  {
    athleteName: { type: String, required: true, trim: true },
    achievementTitle: { type: String, required: true, trim: true },
    competitionName: { type: String, required: true, trim: true },
    competitionLocation: { type: String, trim: true },
    wushuEvent: { type: String, trim: true },
    level: {
      type: String,
      enum: ['state', 'national', 'international', 'district'],
      required: true,
    },
    ageGroup: { type: String, trim: true },
    medal: {
      type: String,
      enum: ['Gold', 'Silver', 'Bronze'],
      required: true,
    },
    date: { type: String, required: true },
    year: { type: String, trim: true },
    shortDescription: { type: String, trim: true },
    fullAchievementStory: { type: String, trim: true },
    photo: { type: String, trim: true },
    photoAlt: { type: String, trim: true },
    featured: { type: Boolean, default: false },
    displayOrder: { type: Number, default: 0 },
    isVisible: { type: Boolean, default: true },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

achievementSchema.index({ isVisible: 1, displayOrder: 1 });
achievementSchema.index({ level: 1 });
achievementSchema.index({ medal: 1 });

export const Achievement = mongoose.model('Achievement', achievementSchema);
