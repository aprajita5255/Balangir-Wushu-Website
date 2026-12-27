import { Router } from 'express';
import { crudFactory } from '../../controllers/crud.factory.js';
import { Testimonial } from '../../models/Testimonial.js';
import { protect } from '../../middleware/auth.middleware.js';
import { requirePermission } from '../../middleware/rbac.middleware.js';

const router = Router();
const { list, create, getOne, update, toggleVisibility, remove } = crudFactory(Testimonial);

router.use(protect);
router.get('/', requirePermission('testimonials', 'view'), list);
router.post('/', requirePermission('testimonials', 'create'), create);
router.get('/:id', requirePermission('testimonials', 'view'), getOne);
router.patch('/:id', requirePermission('testimonials', 'edit'), update);
router.patch('/:id/hide', requirePermission('testimonials', 'hide'), toggleVisibility);
router.delete('/:id', requirePermission('testimonials', 'delete'), remove);

export default router;
