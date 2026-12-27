import cors from 'cors';
import express from 'express';
import cookieParser from 'cookie-parser';
import { rateLimit } from 'express-rate-limit';
import helmet from 'helmet';
import healthRouter from './routes/health.js';
import adminAuthRouter from './routes/admin/auth.routes.js';
import adminUsersRouter from './routes/admin/users.routes.js';
import adminPermissionsRouter from './routes/admin/permissions.routes.js';
import adminSettingsRouter from './routes/admin/settings.routes.js';
import adminSubmissionsRouter from './routes/admin/submissions.routes.js';
import adminHomeRouter from './routes/admin/home.routes.js';
import adminQuicknavRouter from './routes/admin/quicknav.routes.js';
import adminAboutRouter from './routes/admin/about.routes.js';
import adminMembersRouter from './routes/admin/members.routes.js';
import adminRecognitionsRouter from './routes/admin/recognitions.routes.js';
import adminBrochureRouter from './routes/admin/brochure.routes.js';
import adminDojosRouter from './routes/admin/dojos.routes.js';
import adminAchievementsRouter from './routes/admin/achievements.routes.js';
import adminNewsRouter from './routes/admin/news.routes.js';
import adminNoticesRouter from './routes/admin/notices.routes.js';
import adminEventsRouter from './routes/admin/events.routes.js';
import adminGalleryRouter from './routes/admin/gallery.routes.js';
import adminTestimonialsRouter from './routes/admin/testimonials.routes.js';
import adminFaqsRouter from './routes/admin/faqs.routes.js';
import adminPartnersRouter from './routes/admin/partners.routes.js';
import adminLiveupdatesRouter from './routes/admin/liveupdates.routes.js';
import adminContactRouter from './routes/admin/contact.routes.js';
import adminNavbarRouter from './routes/admin/navbar.routes.js';
import adminFooterRouter from './routes/admin/footer.routes.js';
import adminUploadRouter from './routes/admin/upload.routes.js';
import publicRouter from './routes/public/index.js';

const app = express();

const corsOrigin = process.env.CLIENT_URL || false;
app.use(
  cors({
    origin: (origin, callback) => {
      if (!corsOrigin) {
        return callback(new Error('CORS not configured'), false);
      }
      if (!origin || origin === corsOrigin) {
        callback(null, origin);
      } else {
        callback(null, false);
      }
    },
    credentials: true,
  })
);

app.use(helmet());
app.use(cookieParser());
app.use(express.json({ limit: '100kb' }));

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: 'Too many requests, please try again later',
});
app.use('/api/', apiLimiter);

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: 'Too many authentication attempts, please try again later',
});
app.use('/api/admin/auth/', authLimiter);

app.use('/api/health', healthRouter);
app.use('/api/admin/auth', adminAuthRouter);
app.use('/api/admin', adminUsersRouter);
app.use('/api/admin/permissions', adminPermissionsRouter);
app.use('/api/admin/submissions', adminSubmissionsRouter);
app.use('/api/admin/home', adminHomeRouter);
app.use('/api/admin/quicknav', adminQuicknavRouter);
app.use('/api/admin/about', adminAboutRouter);
app.use('/api/admin/members', adminMembersRouter);
app.use('/api/admin/recognitions', adminRecognitionsRouter);
app.use('/api/admin/brochure', adminBrochureRouter);
app.use('/api/admin/dojos', adminDojosRouter);
app.use('/api/admin/achievements', adminAchievementsRouter);
app.use('/api/admin/news', adminNewsRouter);
app.use('/api/admin/notices', adminNoticesRouter);
app.use('/api/admin/events', adminEventsRouter);
app.use('/api/admin/gallery', adminGalleryRouter);
app.use('/api/admin/testimonials', adminTestimonialsRouter);
app.use('/api/admin/faqs', adminFaqsRouter);
app.use('/api/admin/partners', adminPartnersRouter);
app.use('/api/admin/liveupdates', adminLiveupdatesRouter);
app.use('/api/admin/contact', adminContactRouter);
app.use('/api/admin/navbar', adminNavbarRouter);
app.use('/api/admin/footer', adminFooterRouter);
app.use('/api/admin/upload', adminUploadRouter);
app.use('/api/admin', adminSettingsRouter);
app.use('/api/admin', adminSubmissionsRouter);
app.use('/api/public', publicRouter);
app.use('/api/submissions', adminSubmissionsRouter);

app.use((req, res) => {
  res.status(404).json({ status: 'error', error: 'Not found' });
});

const errorHandler = (err, req, res, _next) => {
  console.error(err);
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors || {}).map((e) => e.message);
    return res
      .status(400)
      .json({ status: 'error', error: messages.join(', ') || 'Validation failed' });
  }
  if (err.name === 'CastError') {
    return res.status(400).json({ status: 'error', error: 'Invalid ID format' });
  }
  if (err.code === 11000) {
    const fields = Object.keys(err.keyPattern || {});
    return res.status(400).json({
      status: 'error',
      error: `Duplicate value for ${fields.join(', ') || 'unique field'}`,
    });
  }
  const status =
    typeof err.statusCode === 'number'
      ? err.statusCode
      : typeof err.status === 'number'
        ? err.status
        : 500;
  if (status >= 500 && !err.isOperational) {
    return res.status(500).json({ status: 'error', error: 'Internal server error' });
  }
  res.status(status).json({ status: 'error', error: err.message });
};

app.use(errorHandler);

export default app;
export { errorHandler };
