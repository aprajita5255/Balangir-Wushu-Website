import { Router } from 'express';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { HomeHero } from '../../models/HomeHero.js';
import { QuickNavCard } from '../../models/QuickNavCard.js';
import { AboutContent } from '../../models/AboutContent.js';
import { Member } from '../../models/Member.js';
import { Recognition } from '../../models/Recognition.js';
import { Brochure } from '../../models/Brochure.js';
import { Dojo } from '../../models/Dojo.js';
import { DojoGallery } from '../../models/DojoGallery.js';
import { DojoTestimonial } from '../../models/DojoTestimonial.js';
import { Achievement } from '../../models/Achievement.js';
import { NewsArticle } from '../../models/NewsArticle.js';
import { Notice } from '../../models/Notice.js';
import { Event } from '../../models/Event.js';
import { GalleryAlbum } from '../../models/GalleryAlbum.js';
import { ContactDetail } from '../../models/ContactDetail.js';
import { FAQ } from '../../models/FAQ.js';
import { Testimonial } from '../../models/Testimonial.js';
import { Partner } from '../../models/Partner.js';
import { Navbar } from '../../models/Navbar.js';
import { Footer } from '../../models/Footer.js';
import { LiveUpdate } from '../../models/LiveUpdate.js';

const router = Router();

router.get(
  '/home',
  asyncHandler(async (req, res) => {
    const [
      hero,
      quickNav,
      about,
      events,
      news,
      achievements,
      dojos,
      albums,
      testimonials,
      faqs,
      partners,
      liveUpdates,
      brochure,
    ] = await Promise.all([
      HomeHero.findOne({ isVisible: true }).sort({ displayOrder: 1 }),
      QuickNavCard.find({ isVisible: true }).sort({ displayOrder: 1 }),
      AboutContent.findOne({ isVisible: true }),
      Event.find({ isVisible: true }).sort({ startDate: 1 }).limit(6),
      NewsArticle.find({ isVisible: true }).sort({ date: -1 }).limit(6),
      Achievement.find({ isVisible: true }).sort({ displayOrder: 1 }).limit(6),
      Dojo.find({ isVisible: true }).sort({ displayOrder: 1 }).limit(4),
      GalleryAlbum.find({ isVisible: true }).sort({ displayOrder: 1 }).limit(4),
      Testimonial.find({ isVisible: true }).sort({ displayOrder: 1 }).limit(6),
      FAQ.find({ isVisible: true }).sort({ displayOrder: 1 }).limit(6),
      Partner.find({ isVisible: true }).sort({ displayOrder: 1 }),
      LiveUpdate.find({ isVisible: true }).sort({ displayOrder: 1 }).limit(10),
      Brochure.findOne({ isVisible: true }),
    ]);
    res.json({
      status: 'success',
      data: {
        hero,
        quickNav,
        about,
        events,
        news,
        achievements,
        dojos,
        albums,
        testimonials,
        faqs,
        partners,
        liveUpdates,
        brochure,
      },
    });
  })
);

router.get(
  '/about',
  asyncHandler(async (req, res) => {
    const [about, members, recognitions, testimonials, brochure] = await Promise.all([
      AboutContent.findOne({ isVisible: true }),
      Member.find({ isVisible: true }).sort({ displayOrder: 1 }),
      Recognition.find({ isVisible: true }).sort({ displayOrder: 1 }),
      Testimonial.find({ isVisible: true }).sort({ displayOrder: 1 }),
      Brochure.findOne({ isVisible: true }),
    ]);
    res.json({ status: 'success', data: { about, members, recognitions, testimonials, brochure } });
  })
);

router.get(
  '/members',
  asyncHandler(async (req, res) => {
    const members = await Member.find({ isVisible: true }).sort({ displayOrder: 1 });
    const partners = await Partner.find({ isVisible: true }).sort({ displayOrder: 1 });
    res.json({ status: 'success', data: { members, partners } });
  })
);

router.get(
  '/members/:slug',
  asyncHandler(async (req, res) => {
    const member = await Member.findOne({ slug: req.params.slug, isVisible: true });
    if (!member) return res.status(404).json({ status: 'error', error: 'Not found' });
    res.json({ status: 'success', data: { member } });
  })
);

router.get(
  '/recognitions',
  asyncHandler(async (req, res) => {
    const recognitions = await Recognition.find({ isVisible: true }).sort({ displayOrder: 1 });
    res.json({ status: 'success', data: { recognitions } });
  })
);

router.get(
  '/dojos',
  asyncHandler(async (req, res) => {
    const { search, location } = req.query;
    const filter = { isVisible: true };
    if (search) {
      const safeSearch = String(search).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.$or = [
        { name: { $regex: safeSearch, $options: 'i' } },
        { areaAddress: { $regex: safeSearch, $options: 'i' } },
      ];
    }
    if (location) filter.locationFilter = location;
    const dojos = await Dojo.find(filter).sort({ displayOrder: 1 });
    res.json({ status: 'success', data: { dojos } });
  })
);

router.get(
  '/dojos/:slug',
  asyncHandler(async (req, res) => {
    const dojo = await Dojo.findOne({ slug: req.params.slug, isVisible: true });
    if (!dojo) return res.status(404).json({ status: 'error', error: 'Not found' });
    const gallery = await DojoGallery.find({ dojo: dojo._id }).sort({ displayOrder: 1 });
    const testimonials = await DojoTestimonial.find({ dojo: dojo._id, isVisible: true }).sort({
      displayOrder: 1,
    });
    res.json({ status: 'success', data: { dojo, gallery, testimonials } });
  })
);

router.get(
  '/achievements',
  asyncHandler(async (req, res) => {
    const { level } = req.query;
    const filter = { isVisible: true };
    if (level && level !== 'all') filter.level = level;
    const achievements = await Achievement.find(filter).sort({ displayOrder: 1 });
    res.json({ status: 'success', data: { achievements } });
  })
);

router.get(
  '/news',
  asyncHandler(async (req, res) => {
    const { category } = req.query;
    const filter = { isVisible: true };
    if (category && category !== 'all') filter.category = category;
    const articles = await NewsArticle.find(filter).sort({ date: -1, displayOrder: 1 });
    const notices = await Notice.find({ isVisible: true }).sort({ displayOrder: 1 });
    res.json({ status: 'success', data: { articles, notices } });
  })
);

router.get(
  '/news/:slug',
  asyncHandler(async (req, res) => {
    const article = await NewsArticle.findOne({ slug: req.params.slug, isVisible: true });
    if (!article) return res.status(404).json({ status: 'error', error: 'Not found' });
    res.json({ status: 'success', data: { article } });
  })
);

router.get(
  '/events',
  asyncHandler(async (req, res) => {
    const { status } = req.query;
    const filter = { isVisible: true };
    const events = await Event.find(filter).sort({ startDate: 1, displayOrder: 1 });
    const eventsWithStatus = events.map((e) => {
      const now = new Date().toISOString().split('T')[0];
      let eventStatus = 'past';
      if (now < e.startDate) eventStatus = 'upcoming';
      else if (now <= e.endDate) eventStatus = 'ongoing';
      return { ...e.toObject(), status: eventStatus };
    });
    const filtered =
      status && status !== 'all'
        ? eventsWithStatus.filter((e) => e.status === status)
        : eventsWithStatus;
    res.json({ status: 'success', data: { events: filtered } });
  })
);

router.get(
  '/events/:slug',
  asyncHandler(async (req, res) => {
    const event = await Event.findOne({ slug: req.params.slug, isVisible: true });
    if (!event) return res.status(404).json({ status: 'error', error: 'Not found' });
    res.json({ status: 'success', data: { event } });
  })
);

router.get(
  '/gallery',
  asyncHandler(async (req, res) => {
    const albums = await GalleryAlbum.find({ isVisible: true }).sort({ displayOrder: 1 });
    res.json({ status: 'success', data: { albums } });
  })
);

router.get(
  '/gallery/:slug',
  asyncHandler(async (req, res) => {
    const album = await GalleryAlbum.findOne({ slug: req.params.slug, isVisible: true });
    if (!album) return res.status(404).json({ status: 'error', error: 'Not found' });
    res.json({ status: 'success', data: { album } });
  })
);

router.get(
  '/contact',
  asyncHandler(async (req, res) => {
    const contact = await ContactDetail.findOne().sort({ createdAt: -1 });
    res.json({ status: 'success', data: contact || {} });
  })
);

router.get(
  '/faqs',
  asyncHandler(async (req, res) => {
    const faqs = await FAQ.find({ isVisible: true }).sort({ displayOrder: 1 });
    res.json({ status: 'success', data: { faqs } });
  })
);

router.get(
  '/testimonials',
  asyncHandler(async (req, res) => {
    const { category } = req.query;
    const filter = { isVisible: true };
    if (category) filter.category = category;
    const testimonials = await Testimonial.find(filter).sort({ displayOrder: 1 });
    res.json({ status: 'success', data: { testimonials } });
  })
);

router.get(
  '/partners',
  asyncHandler(async (req, res) => {
    const partners = await Partner.find({ isVisible: true }).sort({ displayOrder: 1 });
    res.json({ status: 'success', data: { partners } });
  })
);

router.get(
  '/navbar',
  asyncHandler(async (req, res) => {
    const navbar = await Navbar.findOne().sort({ createdAt: -1 });
    res.json({ status: 'success', data: navbar || {} });
  })
);

router.get(
  '/footer',
  asyncHandler(async (req, res) => {
    const footer = await Footer.findOne().sort({ createdAt: -1 });
    res.json({ status: 'success', data: footer || {} });
  })
);

export default router;
