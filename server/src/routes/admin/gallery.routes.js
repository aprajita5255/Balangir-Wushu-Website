import { Router } from 'express';
import { crudFactory } from '../../controllers/crud.factory.js';
import { GalleryAlbum } from '../../models/GalleryAlbum.js';
import { protect } from '../../middleware/auth.middleware.js';
import { requirePermission } from '../../middleware/rbac.middleware.js';

const router = Router();
const { list, create, getOne, update, toggleVisibility, remove } = crudFactory(GalleryAlbum);

router.use(protect);
router.get('/', requirePermission('albums', 'view'), list);
router.post('/', requirePermission('albums', 'create'), create);
router.get('/:id', requirePermission('albums', 'view'), getOne);
router.patch('/:id', requirePermission('albums', 'edit'), update);
router.patch('/:id/hide', requirePermission('albums', 'hide'), toggleVisibility);
router.delete('/:id', requirePermission('albums', 'delete'), remove);

export default router;
