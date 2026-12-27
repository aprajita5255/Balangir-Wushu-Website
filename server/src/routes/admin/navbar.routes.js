import { Router } from 'express';
import { crudFactory } from '../../controllers/crud.factory.js';
import { Navbar } from '../../models/Navbar.js';
import { protect } from '../../middleware/auth.middleware.js';
import { requirePermission } from '../../middleware/rbac.middleware.js';

const router = Router();
const { list, getOne, update } = crudFactory(Navbar);

router.use(protect);
router.get('/', requirePermission('navbar', 'view'), list);
router.get('/:id', requirePermission('navbar', 'view'), getOne);
router.patch('/:id', requirePermission('navbar', 'edit'), update);

export default router;
