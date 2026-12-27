import { Router } from 'express';
import { crudFactory } from '../../controllers/crud.factory.js';
import { Brochure } from '../../models/Brochure.js';
import { protect } from '../../middleware/auth.middleware.js';
import { requirePermission } from '../../middleware/rbac.middleware.js';

const router = Router();
const { list, create, getOne, update, toggleVisibility } = crudFactory(Brochure);

router.use(protect);
router.get('/', requirePermission('brochure', 'view'), list);
router.post('/', requirePermission('brochure', 'edit'), create);
router.get('/:id', requirePermission('brochure', 'view'), getOne);
router.patch('/:id', requirePermission('brochure', 'edit'), update);
router.patch('/:id/hide', requirePermission('brochure', 'edit'), toggleVisibility);

export default router;
