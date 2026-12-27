import mongoose from 'mongoose';

const contactDetailSchema = new mongoose.Schema(
  {
    associationName: { type: String, trim: true },
    shortName: { type: String, trim: true },
    logo: { type: String, trim: true },
    logoAlt: { type: String, trim: true },
    address: { type: String, trim: true },
    plusCode: { type: String, trim: true },
    coordinates: {
      lat: { type: Number },
      lng: { type: Number },
    },
    mapLink: { type: String, trim: true },
    phone: { type: String, trim: true },
    email: { type: String, trim: true },
    officeHours: { type: String, trim: true },
    footerDescription: { type: String, trim: true },
    copyrightText: { type: String, trim: true },
    membersIntro: { type: String, trim: true },
    faqsIntro: { type: String, trim: true },
    socialLinks: [{ platform: String, url: String }],
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

export const ContactDetail = mongoose.model('ContactDetail', contactDetailSchema);
