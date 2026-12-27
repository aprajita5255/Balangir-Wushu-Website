import { Router } from 'express';
import { crudFactory } from '../../controllers/crud.factory.js';
import { Partner } from '../../models/Partner.js';
import { protect } from '../../middleware/auth.middleware.js';
import { requirePermission } from '../../middleware/rbac.middleware.js';

const router = Router();
const { list, create, getOne, update, toggleVisibility, remove } = crudFactory(Partner);

router.use(protect);
router.get('/', requirePermission('partners', 'view'), list);
router.post('/', requirePermission('partners', 'create'), create);
router.get('/:id', requirePermission('partners', 'view'), getOne);
router.patch('/:id', requirePermission('partners', 'edit'), update);
router.patch('/:id/hide', requirePermission('partners', 'hide'), toggleVisibility);
router.delete('/:id', requirePermission('partners', 'delete'), remove);

export default router;
