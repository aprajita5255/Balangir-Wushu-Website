import { Router } from 'express';
import { crudFactory } from '../../controllers/crud.factory.js';
import { NewsArticle } from '../../models/NewsArticle.js';
import { protect } from '../../middleware/auth.middleware.js';
import { requirePermission } from '../../middleware/rbac.middleware.js';

const router = Router();
const { list, create, getOne, update, toggleVisibility, remove } = crudFactory(NewsArticle);

router.use(protect);
router.get('/', requirePermission('news', 'view'), list);
router.post('/', requirePermission('news', 'create'), create);
router.get('/:id', requirePermission('news', 'view'), getOne);
router.patch('/:id', requirePermission('news', 'edit'), update);
router.patch('/:id/hide', requirePermission('news', 'hide'), toggleVisibility);
router.delete('/:id', requirePermission('news', 'delete'), remove);

export default router;
