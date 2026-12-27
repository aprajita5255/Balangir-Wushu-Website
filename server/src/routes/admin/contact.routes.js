import { Router } from 'express';
import { crudFactory } from '../../controllers/crud.factory.js';
import { ContactDetail } from '../../models/ContactDetail.js';
import { protect } from '../../middleware/auth.middleware.js';
import { requirePermission } from '../../middleware/rbac.middleware.js';

const router = Router();
const { list, create, getOne, update, toggleVisibility } = crudFactory(ContactDetail);

router.use(protect);
router.get('/', requirePermission('contactdetails', 'view'), list);
router.post('/', requirePermission('contactdetails', 'edit'), create);
router.get('/:id', requirePermission('contactdetails', 'view'), getOne);
router.patch('/:id', requirePermission('contactdetails', 'edit'), update);
router.patch('/:id/hide', requirePermission('contactdetails', 'edit'), toggleVisibility);

export default router;
