import { Router } from 'express';
import { crudFactory } from '../../controllers/crud.factory.js';
import { HomeHero } from '../../models/HomeHero.js';
import { protect } from '../../middleware/auth.middleware.js';
import { requirePermission } from '../../middleware/rbac.middleware.js';

const router = Router();
const { list, create, getOne, update, toggleVisibility } = crudFactory(HomeHero);

router.use(protect);
router.get('/', requirePermission('hero', 'view'), list);
router.post('/', requirePermission('hero', 'edit'), create);
router.get('/:id', requirePermission('hero', 'view'), getOne);
router.patch('/:id', requirePermission('hero', 'edit'), update);
router.patch('/:id/hide', requirePermission('hero', 'edit'), toggleVisibility);

export default router;
