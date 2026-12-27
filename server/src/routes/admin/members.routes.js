import { Router } from 'express';
import { crudFactory } from '../../controllers/crud.factory.js';
import { Member } from '../../models/Member.js';
import { protect } from '../../middleware/auth.middleware.js';
import { requirePermission } from '../../middleware/rbac.middleware.js';

const router = Router();
const { list, create, getOne, update, toggleVisibility, remove } = crudFactory(Member);

router.use(protect);
router.get('/', requirePermission('members', 'view'), list);
router.post('/', requirePermission('members', 'create'), create);
router.get('/:id', requirePermission('members', 'view'), getOne);
router.patch('/:id', requirePermission('members', 'edit'), update);
router.patch('/:id/hide', requirePermission('members', 'hide'), toggleVisibility);
router.delete('/:id', requirePermission('members', 'delete'), remove);

export default router;
