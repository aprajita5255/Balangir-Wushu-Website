import { Router } from 'express';
import { crudFactory } from '../../controllers/crud.factory.js';
import { Footer } from '../../models/Footer.js';
import { protect } from '../../middleware/auth.middleware.js';
import { requirePermission } from '../../middleware/rbac.middleware.js';

const router = Router();
const { list, create, getOne, update, toggleVisibility } = crudFactory(Footer);

router.use(protect);
router.get('/', requirePermission('footer', 'view'), list);
router.post('/', requirePermission('footer', 'edit'), create);
router.get('/:id', requirePermission('footer', 'view'), getOne);
router.patch('/:id', requirePermission('footer', 'edit'), update);
router.patch('/:id/hide', requirePermission('footer', 'edit'), toggleVisibility);

export default router;
