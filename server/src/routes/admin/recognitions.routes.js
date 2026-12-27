import { Router } from 'express';
import { crudFactory } from '../../controllers/crud.factory.js';
import { Recognition } from '../../models/Recognition.js';
import { protect } from '../../middleware/auth.middleware.js';
import { requirePermission } from '../../middleware/rbac.middleware.js';

const router = Router();
const { list, create, getOne, update, toggleVisibility, remove } = crudFactory(Recognition);

router.use(protect);
router.get('/', requirePermission('recognitions', 'view'), list);
router.post('/', requirePermission('recognitions', 'create'), create);
router.get('/:id', requirePermission('recognitions', 'view'), getOne);
router.patch('/:id', requirePermission('recognitions', 'edit'), update);
router.patch('/:id/hide', requirePermission('recognitions', 'hide'), toggleVisibility);
router.delete('/:id', requirePermission('recognitions', 'delete'), remove);

export default router;
