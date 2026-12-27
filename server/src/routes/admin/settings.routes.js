import { Router } from 'express';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { AppError } from '../../utils/AppError.js';
import { SiteSetting } from '../../models/SiteSetting.js';
import { ContactDetail } from '../../models/ContactDetail.js';
import { Navbar } from '../../models/Navbar.js';
import { Footer } from '../../models/Footer.js';
import { SocialLink } from '../../models/SocialLink.js';
import { protect } from '../../middleware/auth.middleware.js';
import { requirePermission, requirePlatformAdmin } from '../../middleware/rbac.middleware.js';

const router = Router();

router.get(
  '/settings',
  protect,
  requirePlatformAdmin,
  asyncHandler(async (req, res) => {
    const settings = await SiteSetting.find().sort({ category: 1, key: 1 });
    res.json({ status: 'success', results: settings.length, data: settings });
  })
);

router.post(
  '/settings',
  protect,
  requirePlatformAdmin,
  asyncHandler(async (req, res) => {
    const { key, value, category } = req.body;
    const setting = await SiteSetting.findOneAndUpdate(
      { key },
      { value, category: category || 'global', updatedBy: req.user?.id },
      { upsert: true, new: true, runValidators: true }
    );
    res.json({ status: 'success', data: setting });
  })
);

router.get(
  '/settings/:key',
  protect,
  requirePlatformAdmin,
  asyncHandler(async (req, res) => {
    const setting = await SiteSetting.findOne({ key: req.params.key });
    if (!setting) throw new AppError('Setting not found', 404);
    res.json({ status: 'success', data: setting });
  })
);

router.get(
  '/contact-details',
  protect,
  requirePermission('contactdetails', 'view'),
  asyncHandler(async (req, res) => {
    const contact = await ContactDetail.findOne().sort({ createdAt: -1 });
    res.json({ status: 'success', data: contact || {} });
  })
);

router.post(
  '/contact-details',
  protect,
  requirePermission('contactdetails', 'edit'),
  asyncHandler(async (req, res) => {
    const contact = await ContactDetail.findOneAndUpdate(
      {},
      { ...req.body, updatedBy: req.user?.id },
      { upsert: true, new: true, runValidators: true }
    );
    res.json({ status: 'success', data: contact });
  })
);

router.get(
  '/social-links',
  protect,
  requirePermission('sociallinks', 'view'),
  asyncHandler(async (req, res) => {
    const links = await SocialLink.find().sort({ displayOrder: 1 });
    res.json({ status: 'success', results: links.length, data: links });
  })
);

router.post(
  '/social-links',
  protect,
  requirePermission('sociallinks', 'create'),
  asyncHandler(async (req, res) => {
    const link = await SocialLink.create({ ...req.body, updatedBy: req.user?.id });
    res.status(201).json({ status: 'success', data: link });
  })
);

router.patch(
  '/social-links/:id',
  protect,
  requirePermission('sociallinks', 'edit'),
  asyncHandler(async (req, res) => {
    const link = await SocialLink.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!link) throw new AppError('Not found', 404);
    res.json({ status: 'success', data: link });
  })
);

router.delete(
  '/social-links/:id',
  protect,
  requirePermission('sociallinks', 'delete'),
  asyncHandler(async (req, res) => {
    await SocialLink.findByIdAndDelete(req.params.id);
    res.json({ status: 'success', message: 'Deleted' });
  })
);

router.get(
  '/navbar',
  protect,
  requirePermission('navbar', 'view'),
  asyncHandler(async (req, res) => {
    const navbar = await Navbar.findOne().sort({ createdAt: -1 });
    res.json({ status: 'success', data: navbar || {} });
  })
);

router.patch(
  '/navbar',
  protect,
  requirePermission('navbar', 'edit'),
  asyncHandler(async (req, res) => {
    const navbar = await Navbar.findOneAndUpdate(
      {},
      { ...req.body, updatedBy: req.user?.id },
      { upsert: true, new: true }
    );
    res.json({ status: 'success', data: navbar });
  })
);

router.get(
  '/footer',
  protect,
  requirePermission('footer', 'view'),
  asyncHandler(async (req, res) => {
    const footer = await Footer.findOne().sort({ createdAt: -1 });
    res.json({ status: 'success', data: footer || {} });
  })
);

router.patch(
  '/footer',
  protect,
  requirePermission('footer', 'edit'),
  asyncHandler(async (req, res) => {
    const footer = await Footer.findOneAndUpdate(
      {},
      { ...req.body, updatedBy: req.user?.id },
      { upsert: true, new: true }
    );
    res.json({ status: 'success', data: footer });
  })
);

export default router;
