import { Router } from 'express';
import { crudFactory } from '../../controllers/crud.factory.js';
import { Event } from '../../models/Event.js';
import { protect } from '../../middleware/auth.middleware.js';
import { requirePermission } from '../../middleware/rbac.middleware.js';

const router = Router();
const { list, create, getOne, update, toggleVisibility, remove } = crudFactory(Event);

router.use(protect);
router.get('/', requirePermission('events', 'view'), list);
router.post('/', requirePermission('events', 'create'), create);
router.get('/:id', requirePermission('events', 'view'), getOne);
router.patch('/:id', requirePermission('events', 'edit'), update);
router.patch('/:id/hide', requirePermission('events', 'hide'), toggleVisibility);
router.delete('/:id', requirePermission('events', 'delete'), remove);

export default router;
