import express from 'express';
import healthRouter from './routes/health.js';

const app = express();

app.use(express.json());
app.use('/api/health', healthRouter);

const errorHandler = (err, req, res, next) => {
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
