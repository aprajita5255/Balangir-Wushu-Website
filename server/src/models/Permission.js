import mongoose from 'mongoose';

const permissionSchema = new mongoose.Schema(
  {
    page: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    action: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      enum: ['view', 'create', 'edit', 'hide', 'delete'],
    },
    description: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

permissionSchema.index({ page: 1, action: 1 }, { unique: true });

export const Permission = mongoose.model('Permission', permissionSchema);
