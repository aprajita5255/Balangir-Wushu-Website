import mongoose from 'mongoose';

const roleSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },
    description: {
      type: String,
      trim: true,
    },
    permissions: [
      {
        page: { type: String, required: true, lowercase: true },
        actions: [{ type: String, lowercase: true }],
      },
    ],
    isSystem: {
      type: Boolean,
      default: false,
    },
    isPlatformAdmin: {
      type: Boolean,
      default: false,
    },
    assignedUserCount: {
      type: Number,
      default: 0,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  { timestamps: true }
);

export const Role = mongoose.model('Role', roleSchema);
