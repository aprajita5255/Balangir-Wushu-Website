import { Router } from 'express';
import { crudFactory } from '../../controllers/crud.factory.js';
import { Achievement } from '../../models/Achievement.js';
import { protect } from '../../middleware/auth.middleware.js';
import { requirePermission } from '../../middleware/rbac.middleware.js';

const router = Router();
const { list, create, getOne, update, toggleVisibility, remove } = crudFactory(Achievement);

router.use(protect);
router.get('/', requirePermission('achievements', 'view'), list);
router.post('/', requirePermission('achievements', 'create'), create);
router.get('/:id', requirePermission('achievements', 'view'), getOne);
router.patch('/:id', requirePermission('achievements', 'edit'), update);
router.patch('/:id/hide', requirePermission('achievements', 'hide'), toggleVisibility);
router.delete('/:id', requirePermission('achievements', 'delete'), remove);

export default router;
