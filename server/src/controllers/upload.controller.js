import { cloudinary, isCloudinaryConfigured } from '../config/cloudinary.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { HomeHero } from '../models/HomeHero.js';
import { AboutContent } from '../models/AboutContent.js';
import { Member } from '../models/Member.js';
import { Dojo } from '../models/Dojo.js';
import { DojoGallery } from '../models/DojoGallery.js';
import { Achievement } from '../models/Achievement.js';
import { NewsArticle } from '../models/NewsArticle.js';
import { Event } from '../models/Event.js';
import { GalleryAlbum } from '../models/GalleryAlbum.js';
import { Partner } from '../models/Partner.js';
import { Testimonial } from '../models/Testimonial.js';
import { Recognition } from '../models/Recognition.js';

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

function escapeRegex(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

async function isMediaReferenced(publicId) {
  const pattern = { $regex: escapeRegex(publicId), $options: 'i' };
  const checks = await Promise.all([
    HomeHero.exists({ $or: [{ backgroundImageUrl: pattern }, { 'heroImage.publicId': publicId }] }),
    AboutContent.exists({ $or: [{ imageUrl: pattern }, { bannerUrl: pattern }] }),
    Member.exists({ photoUrl: pattern }),
    Dojo.exists({ $or: [{ imageUrl: pattern }, { coverUrl: pattern }] }),
    DojoGallery.exists({ imageUrl: pattern }),
    Achievement.exists({ imageUrl: pattern }),
    NewsArticle.exists({ imageUrl: pattern }),
    Event.exists({ $or: [{ imageUrl: pattern }, { bannerUrl: pattern }] }),
    GalleryAlbum.exists({ $or: [{ coverImageUrl: pattern }, { 'photos.url': pattern }] }),
    Partner.exists({ logoUrl: pattern }),
    Testimonial.exists({ photoUrl: pattern }),
    Recognition.exists({ imageUrl: pattern }),
  ]);
  return checks.some(Boolean);
}

export const uploadImage = asyncHandler(async (req, res) => {
  if (!isCloudinaryConfigured()) {
    throw new AppError('Media upload service (Cloudinary) is not configured', 503);
  }
  if (!req.file) {
    throw new AppError('No image file provided', 400);
  }
  if (req.file.size > MAX_FILE_SIZE) {
    throw new AppError('Image size must not exceed 5 MB', 400);
  }
  if (!ALLOWED_MIME_TYPES.includes(req.file.mimetype)) {
    throw new AppError('Only JPG, PNG, and WEBP images are allowed', 400);
  }

  res.json({
    status: 'success',
    data: {
      url: req.file.path,
      publicId: req.file.filename,
      alt: typeof req.body.alt === 'string' ? req.body.alt.trim() : '',
    },
  });
});

export const deleteImage = asyncHandler(async (req, res) => {
  if (!isCloudinaryConfigured()) {
    throw new AppError('Media upload service (Cloudinary) is not configured', 503);
  }
  const { publicId } = req.body;
  if (!publicId || typeof publicId !== 'string') {
    throw new AppError('Public ID is required', 400);
  }

  const inUse = await isMediaReferenced(publicId);
  if (inUse) {
    throw new AppError(
      'Cannot delete media because it is still referenced by published or saved content',
      409
    );
  }

  await cloudinary.uploader.destroy(publicId);
  res.json({ status: 'success', message: 'Image deleted successfully' });
});
