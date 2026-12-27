import { AppError } from '../utils/AppError.js';

export const validateId = (req, res, next) => {
  const id = req.params.id || req.params.slug;
  if (!id) {
    return next(new AppError('ID is required', 400));
  }
  next();
};

export const paginate = (req, res, next) => {
  req.pagination = {
    page: Math.max(1, parseInt(req.query.page, 10) || 1),
    limit: Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 20)),
  };
  req.pagination.skip = (req.pagination.page - 1) * req.pagination.limit;
  next();
};

export const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};
