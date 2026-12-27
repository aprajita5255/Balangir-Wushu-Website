import { Router } from 'express';
import { crudFactory } from '../../controllers/crud.factory.js';
import { FAQ } from '../../models/FAQ.js';
import { protect } from '../../middleware/auth.middleware.js';
import { requirePermission } from '../../middleware/rbac.middleware.js';

const router = Router();
const { list, create, getOne, update, toggleVisibility, remove } = crudFactory(FAQ);

router.use(protect);
router.get('/', requirePermission('faqs', 'view'), list);
router.post('/', requirePermission('faqs', 'create'), create);
router.get('/:id', requirePermission('faqs', 'view'), getOne);
router.patch('/:id', requirePermission('faqs', 'edit'), update);
router.patch('/:id/hide', requirePermission('faqs', 'hide'), toggleVisibility);
router.delete('/:id', requirePermission('faqs', 'delete'), remove);

export default router;
