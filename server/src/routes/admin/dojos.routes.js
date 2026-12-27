import { Router } from 'express';
import { crudFactory } from '../../controllers/crud.factory.js';
import { Dojo } from '../../models/Dojo.js';
import { protect } from '../../middleware/auth.middleware.js';
import { requirePermission } from '../../middleware/rbac.middleware.js';

const router = Router();
const { list, create, getOne, update, toggleVisibility, remove } = crudFactory(Dojo);

router.use(protect);
router.get('/', requirePermission('dojos', 'view'), list);
router.post('/', requirePermission('dojos', 'create'), create);
router.get('/:id', requirePermission('dojos', 'view'), getOne);
router.patch('/:id', requirePermission('dojos', 'edit'), update);
router.patch('/:id/hide', requirePermission('dojos', 'hide'), toggleVisibility);
router.delete('/:id', requirePermission('dojos', 'delete'), remove);

export default router;
