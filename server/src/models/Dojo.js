import mongoose from 'mongoose';

const dojoSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    centreType: { type: String, trim: true },
    areaAddress: { type: String, trim: true },
    locationFilter: { type: String, trim: true },
    trainingSummary: { type: String, trim: true },
    shortDescription: { type: String, trim: true },
    photo: { type: String, trim: true },
    photoAlt: { type: String, trim: true },
    fullAddress: { type: String, trim: true },
    mapLink: { type: String, trim: true },
    disciplinesOffered: { type: String, trim: true },
    trainingDays: { type: String, trim: true },
    morningSession: { type: String, trim: true },
    eveningSession: { type: String, trim: true },
    facilities: { type: String, trim: true },
    contactInfo: { type: String, trim: true },
    slug: { type: String, required: true, trim: true, unique: true, lowercase: true },
    displayOrder: { type: Number, default: 0 },
    isVisible: { type: Boolean, default: true },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

dojoSchema.index({ slug: 1 }, { unique: true });
dojoSchema.index({ isVisible: 1, displayOrder: 1 });
dojoSchema.index({ locationFilter: 1 });

export const Dojo = mongoose.model('Dojo', dojoSchema);
