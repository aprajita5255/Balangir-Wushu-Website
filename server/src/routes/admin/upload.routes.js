import { Router } from 'express';
import multer from 'multer';
import { isCloudinaryConfigured, storage } from '../../config/cloudinary.js';
import { protect } from '../../middleware/auth.middleware.js';
import { uploadImage, deleteImage } from '../../controllers/upload.controller.js';
import { AppError } from '../../utils/AppError.js';

const router = Router();

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowed.includes(file.mimetype)) {
      return cb(new AppError('Only JPG, PNG, and WEBP images are allowed', 400), false);
    }
    cb(null, true);
  },
});

function requireAnyMediaPermission(allowedActions) {
  return (req, res, next) => {
    if (!req.user) {
      return next(new AppError('Not authorized to access this route', 401));
    }
    if (req.user.isPlatformAdmin) return next();
    const perms = req.user.role?.permissions || [];
    const hasAccess = perms.some((p) => (p.actions || []).some((a) => allowedActions.includes(a)));
    if (!hasAccess) {
      return next(new AppError('Insufficient permissions for media management', 403));
    }
    next();
  };
}

function ensureCloudinary(req, res, next) {
  if (!isCloudinaryConfigured()) {
    return next(new AppError('Media upload service (Cloudinary) is not configured', 503));
  }
  next();
}

router.post(
  '/upload',
  protect,
  requireAnyMediaPermission(['create', 'edit']),
  ensureCloudinary,
  upload.single('image'),
  uploadImage
);

router.delete(
  '/delete',
  protect,
  requireAnyMediaPermission(['delete', 'edit']),
  ensureCloudinary,
  deleteImage
);

export default router;
