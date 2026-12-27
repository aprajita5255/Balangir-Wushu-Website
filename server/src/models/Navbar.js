import mongoose from 'mongoose';

const navbarSchema = new mongoose.Schema(
  {
    primaryLinks: [
      {
        label: { type: String, trim: true },
        to: { type: String, trim: true },
        displayOrder: { type: Number, default: 0 },
      },
    ],
    moreLinks: [
      {
        label: { type: String, trim: true },
        to: { type: String, trim: true },
        displayOrder: { type: Number, default: 0 },
      },
    ],
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

export const Navbar = mongoose.model('Navbar', navbarSchema);
