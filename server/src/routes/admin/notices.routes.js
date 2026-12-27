import { Router } from 'express';
import { crudFactory } from '../../controllers/crud.factory.js';
import { Notice } from '../../models/Notice.js';
import { protect } from '../../middleware/auth.middleware.js';
import { requirePermission } from '../../middleware/rbac.middleware.js';

const router = Router();
const { list, create, getOne, update, toggleVisibility, remove } = crudFactory(Notice);

router.use(protect);
router.get('/', requirePermission('notices', 'view'), list);
router.post('/', requirePermission('notices', 'create'), create);
router.get('/:id', requirePermission('notices', 'view'), getOne);
router.patch('/:id', requirePermission('notices', 'edit'), update);
router.patch('/:id/hide', requirePermission('notices', 'hide'), toggleVisibility);
router.delete('/:id', requirePermission('notices', 'delete'), remove);

export default router;
