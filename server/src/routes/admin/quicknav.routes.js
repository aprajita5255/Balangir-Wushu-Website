import { Router } from 'express';
import { crudFactory } from '../../controllers/crud.factory.js';
import { QuickNavCard } from '../../models/QuickNavCard.js';
import { protect } from '../../middleware/auth.middleware.js';
import { requirePermission } from '../../middleware/rbac.middleware.js';

const router = Router();
const { list, create, getOne, update, toggleVisibility, remove } = crudFactory(QuickNavCard);

router.use(protect);
router.get('/', requirePermission('quicknav', 'view'), list);
router.post('/', requirePermission('quicknav', 'create'), create);
router.get('/:id', requirePermission('quicknav', 'view'), getOne);
router.patch('/:id', requirePermission('quicknav', 'edit'), update);
router.patch('/:id/hide', requirePermission('quicknav', 'hide'), toggleVisibility);
router.delete('/:id', requirePermission('quicknav', 'delete'), remove);

export default router;
