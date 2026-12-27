import { Router } from 'express';
import { Permission } from '../../models/Permission.js';
import { Role } from '../../models/Role.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { AppError } from '../../utils/AppError.js';
import { protect } from '../../middleware/auth.middleware.js';
import { requirePlatformAdmin } from '../../middleware/rbac.middleware.js';
import { DEFAULT_PERMISSIONS } from '../../seed/defaultPermissions.js';

const router = Router();

router.get(
  '/',
  protect,
  asyncHandler(async (req, res) => {
    const permissions = await Permission.find().sort({ page: 1, action: 1 });
    if (permissions.length === 0) {
      await Permission.insertMany(
        DEFAULT_PERMISSIONS.flatMap((p) =>
          p.actions.map((action) => ({ page: p.page, action, description: `${p.page}.${action}` }))
        )
      );
    }
    const all = await Permission.find().sort({ page: 1, action: 1 });
    res.json({ status: 'success', results: all.length, data: all });
  })
);

router.post(
  '/seed',
  protect,
  requirePlatformAdmin,
  asyncHandler(async (req, res) => {
    await Permission.deleteMany({});
    const docs = DEFAULT_PERMISSIONS.flatMap((p) =>
      p.actions.map((action) => ({ page: p.page, action, description: `${p.page}.${action}` }))
    );
    await Permission.insertMany(docs);
    res.json({ status: 'success', message: 'Permissions seeded', count: docs.length });
  })
);

router.post(
  '/initialize',
  protect,
  requirePlatformAdmin,
  asyncHandler(async (req, res) => {
    const platformAdminRole = await Role.findOne({ isPlatformAdmin: true });
    if (!platformAdminRole) {
      await Role.create({
        name: 'Platform Admin',
        description: 'Full system access',
        permissions: DEFAULT_PERMISSIONS.map((p) => ({ page: p.page, actions: p.actions })),
        isSystem: true,
        isPlatformAdmin: true,
      });
    }
    const assocAdminRole = await Role.findOne({ name: 'Association Admin' });
    if (!assocAdminRole) {
      await Role.create({
        name: 'Association Admin',
        description: 'Manages BDWA website content',
        permissions: DEFAULT_PERMISSIONS.filter((p) => p.page !== 'look').map((p) => ({
          page: p.page,
          actions: p.actions,
        })),
        isSystem: true,
      });
    }
    res.json({ status: 'success', message: 'Roles initialized' });
  })
);

export default router;
