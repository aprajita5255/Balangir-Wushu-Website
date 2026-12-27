import { Router } from 'express';
import { crudFactory } from '../../controllers/crud.factory.js';
import { AboutContent } from '../../models/AboutContent.js';
import { protect } from '../../middleware/auth.middleware.js';
import { requirePermission } from '../../middleware/rbac.middleware.js';

const router = Router();
const { list, create, getOne, update, toggleVisibility } = crudFactory(AboutContent);

router.use(protect);
router.get('/', requirePermission('about', 'view'), list);
router.post('/', requirePermission('about', 'edit'), create);
router.get('/:id', requirePermission('about', 'view'), getOne);
router.patch('/:id', requirePermission('about', 'edit'), update);
router.patch('/:id/hide', requirePermission('about', 'edit'), toggleVisibility);

export default router;
