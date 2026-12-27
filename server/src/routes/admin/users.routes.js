import { Router } from 'express';
import {
  getUsers,
  createUser,
  getUser,
  updateUser,
  deleteUser,
  toggleUserStatus,
  getRoles,
  createRole,
  getRole,
  updateRole,
  deleteRole,
} from '../../controllers/user.controller.js';
import { protect } from '../../middleware/auth.middleware.js';
import { requirePermission } from '../../middleware/rbac.middleware.js';

const router = Router();

router.use(protect);

router.get('/users', requirePermission('users', 'view'), getUsers);
router.post('/users', requirePermission('users', 'create'), createUser);
router.get('/users/:id', requirePermission('users', 'view'), getUser);
router.patch('/users/:id', requirePermission('users', 'edit'), updateUser);
router.delete('/users/:id', requirePermission('users', 'delete'), deleteUser);
router.patch('/users/:id/status', requirePermission('users', 'edit'), toggleUserStatus);

router.get('/roles', requirePermission('roles', 'view'), getRoles);
router.post('/roles', requirePermission('roles', 'create'), createRole);
router.get('/roles/:id', requirePermission('roles', 'view'), getRole);
router.patch('/roles/:id', requirePermission('roles', 'edit'), updateRole);
router.delete('/roles/:id', requirePermission('roles', 'delete'), deleteRole);

export default router;
