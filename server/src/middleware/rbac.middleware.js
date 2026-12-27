import { AppError } from '../utils/AppError.js';
import { Role } from '../models/Role.js';

const PERMISSION_ACTIONS = ['view', 'create', 'edit', 'hide', 'delete'];

const PLATFORM_ONLY_PAGES = ['look'];

function hasPermission(user, page, action) {
  if (user.isPlatformAdmin) return true;
  if (!user.role) return false;
  const rolePermissions = user.role.permissions || [];
  const perm = rolePermissions.find((p) => p.page === page);
  if (!perm) return false;
  return perm.actions.includes(action);
}

function canModifyPlatformSettings(user) {
  return user.isPlatformAdmin;
}

export function requirePermission(page, action) {
  return async (req, res, next) => {
    try {
      if (!req.user) {
        return next(new AppError('Not authorized to access this route', 401));
      }
      if (PLATFORM_ONLY_PAGES.includes(page) && !req.user.isPlatformAdmin) {
        return next(new AppError('Platform Admin only', 403));
      }
      if (!hasPermission(req.user, page, action)) {
        return next(new AppError('Insufficient permissions', 403));
      }
      next();
    } catch (err) {
      next(err);
    }
  };
}

export function requirePlatformAdmin(req, res, next) {
  if (!req.user || !req.user.isPlatformAdmin) {
    return next(new AppError('Platform Admin access required', 403));
  }
  next();
}

export async function preventPlatformAdminModification(req, res, next) {
  if (req.user && req.user.isPlatformAdmin && req.params.userId) {
    const targetUser = await req.app.locals.UserModel.findById(req.params.userId);
    if (targetUser && targetUser.isPlatformAdmin) {
      return next(new AppError('Cannot modify Platform Admin accounts', 403));
    }
  }
  next();
}

export { hasPermission, canModifyPlatformSettings, PERMISSION_ACTIONS };
