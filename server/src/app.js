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

const errorHandler = (err, req, res, _next) => {
  console.error(err);
  const status = err.status || err.statusCode || 500;
  if (status >= 500) {
    return res.status(500).json({ status: 'error', error: 'Internal server error' });
  }
  res.status(status).json({ status: 'error', error: err.message });
};

app.use(errorHandler);

export default app;
export { errorHandler };
