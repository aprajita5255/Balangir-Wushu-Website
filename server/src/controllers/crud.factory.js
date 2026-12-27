import mongoose from 'mongoose';
import { asyncHandler } from '../utils/asyncHandler.js';
import { AppError } from '../utils/AppError.js';

const PROTECTED_FIELDS = new Set([
  '_id',
  '__v',
  'createdAt',
  'updatedAt',
  'createdBy',
  'updatedBy',
]);

function escapeRegex(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function getAllowedFields(Model, explicitFields) {
  if (Array.isArray(explicitFields) && explicitFields.length > 0) {
    return new Set(explicitFields.filter((f) => !PROTECTED_FIELDS.has(f)));
  }
  const topLevel = new Set();
  for (const path of Object.keys(Model.schema.paths)) {
    const root = path.split('.')[0];
    if (!PROTECTED_FIELDS.has(root)) {
      topLevel.add(root);
    }
  }
  return topLevel;
}

function sanitizePayload(body, allowedSet) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw new AppError('Invalid request payload', 400);
  }
  const sanitized = {};
  const unknown = [];
  for (const key of Object.keys(body)) {
    if (PROTECTED_FIELDS.has(key)) {
      throw new AppError(`Protected field "${key}" cannot be modified`, 400);
    }
    if (!allowedSet.has(key)) {
      unknown.push(key);
    } else {
      sanitized[key] = body[key];
    }
  }
  if (unknown.length > 0) {
    throw new AppError(`Unknown field(s): ${unknown.join(', ')}`, 400);
  }
  return sanitized;
}

export function crudFactory(Model, options = {}) {
  const allowedSet = getAllowedFields(Model, options.allowedFields);

  const list = asyncHandler(async (req, res) => {
    const rawPage = parseInt(req.query.page, 10) || req.pagination?.page || 1;
    const rawLimit = parseInt(req.query.limit, 10) || req.pagination?.limit || 20;
    const page = Math.max(1, rawPage);
    const limit = Math.min(100, Math.max(1, rawLimit));
    const skip = (page - 1) * limit;

    const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';
    const filter = {};

    if (search) {
      const safeSearch = escapeRegex(search);
      const stringPaths = Object.keys(Model.schema.paths).filter(
        (key) => Model.schema.paths[key].instance === 'String'
      );
      if (stringPaths.length > 0) {
        filter.$or = stringPaths.map((key) => ({
          [key]: { $regex: safeSearch, $options: 'i' },
        }));
      }
    }

    if (req.query.isVisible !== undefined) {
      filter.isVisible = req.query.isVisible === 'true';
    }

    const total = await Model.countDocuments(filter);
    const items = await Model.find(filter)
      .skip(skip)
      .limit(limit)
      .sort({ displayOrder: 1, createdAt: -1 });

    res.json({
      status: 'success',
      results: items.length,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      data: items,
    });
  });

  const create = asyncHandler(async (req, res) => {
    const payload = sanitizePayload(req.body, allowedSet);
    const item = await Model.create({
      ...payload,
      createdBy: req.user?._id,
      updatedBy: req.user?._id,
    });
    res.status(201).json({ status: 'success', data: item });
  });

  const getOne = asyncHandler(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
      throw new AppError('Invalid ID', 400);
    }
    const item = await Model.findById(req.params.id);
    if (!item) throw new AppError('Not found', 404);
    res.json({ status: 'success', data: item });
  });

  const update = asyncHandler(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
      throw new AppError('Invalid ID', 400);
    }
    const payload = sanitizePayload(req.body, allowedSet);
    const item = await Model.findByIdAndUpdate(
      req.params.id,
      { ...payload, updatedBy: req.user?._id },
      { new: true, runValidators: true }
    );
    if (!item) throw new AppError('Not found', 404);
    res.json({ status: 'success', data: item });
  });

  const toggleVisibility = asyncHandler(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
      throw new AppError('Invalid ID', 400);
    }
    const item = await Model.findById(req.params.id);
    if (!item) throw new AppError('Not found', 404);
    item.isVisible = !item.isVisible;
    item.updatedBy = req.user?._id;
    await item.save();
    res.json({ status: 'success', data: item });
  });

  const remove = asyncHandler(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
      throw new AppError('Invalid ID', 400);
    }
    const item = await Model.findByIdAndDelete(req.params.id);
    if (!item) throw new AppError('Not found', 404);
    res.json({ status: 'success', message: 'Deleted' });
  });

  return { list, create, getOne, update, toggleVisibility, remove };
}
