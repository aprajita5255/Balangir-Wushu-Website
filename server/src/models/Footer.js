import mongoose from 'mongoose';

const footerSchema = new mongoose.Schema(
  {
    footerDescription: { type: String, trim: true },
    copyrightText: { type: String, trim: true },
    address: { type: String, trim: true },
    phone: { type: String, trim: true },
    email: { type: String, trim: true },
    socialLinks: [{ platform: String, url: String }],
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

export const Footer = mongoose.model('Footer', footerSchema);
