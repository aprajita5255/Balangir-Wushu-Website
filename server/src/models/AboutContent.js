import mongoose from 'mongoose';

const aboutContentSchema = new mongoose.Schema(
  {
    heading: { type: String, trim: true },
    associationPreviewHeading: { type: String, trim: true },
    associationPreviewIntro: { type: String, trim: true },
    associationPreviewPhoto: { type: String, trim: true },
    associationPreviewPhotoAlt: { type: String, trim: true },
    wushuPreviewHeading: { type: String, trim: true },
    wushuPreviewIntro: { type: String, trim: true },
    wushuPreviewPhoto: { type: String, trim: true },
    wushuPreviewPhotoAlt: { type: String, trim: true },
    wushuIntro1: { type: String, trim: true },
    wushuIntro2: { type: String, trim: true },
    taoluImage: { type: String, trim: true },
    taoluImageAlt: { type: String, trim: true },
    sandaImage: { type: String, trim: true },
    sandaImageAlt: { type: String, trim: true },
    associationHeading: { type: String, trim: true },
    associationIntro1: { type: String, trim: true },
    associationIntro2: { type: String, trim: true },
    insideImages: [
      {
        src: { type: String, trim: true },
        alt: { type: String, trim: true },
      },
    ],
    isVisible: { type: Boolean, default: true },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

export const AboutContent = mongoose.model('AboutContent', aboutContentSchema);
