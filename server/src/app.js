import cors from 'cors';
import express from 'express';
import healthRouter from './routes/health.js';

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
  })
);

app.use(express.json({ limit: '100kb' }));

app.use('/api/health', healthRouter);

app.use((req, res) => {
  res.status(404).json({ status: 'error', error: 'Not found' });
});

app.use((err, req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({
    status: 'error',
    error: err.message || 'Internal server error',
  });
});

export default app;
