import { Router } from 'express';
import { crudFactory } from '../../controllers/crud.factory.js';
import { LiveUpdate } from '../../models/LiveUpdate.js';
import { protect } from '../../middleware/auth.middleware.js';
import { requirePermission } from '../../middleware/rbac.middleware.js';

const router = Router();
const { list, create, getOne, update, toggleVisibility, remove } = crudFactory(LiveUpdate);

router.use(protect);
router.get('/', requirePermission('liveupdates', 'view'), list);
router.post('/', requirePermission('liveupdates', 'create'), create);
router.get('/:id', requirePermission('liveupdates', 'view'), getOne);
router.patch('/:id', requirePermission('liveupdates', 'edit'), update);
router.patch('/:id/hide', requirePermission('liveupdates', 'hide'), toggleVisibility);
router.delete('/:id', requirePermission('liveupdates', 'delete'), remove);

export default router;
