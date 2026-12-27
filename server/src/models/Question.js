import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    question: { type: String, required: true, trim: true },
    category: { type: String, trim: true },
    isRead: { type: Boolean, default: false },
    submittedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

questionSchema.index({ submittedAt: -1 });
questionSchema.index({ isRead: 1 });

export const Question = mongoose.model('Question', questionSchema);
