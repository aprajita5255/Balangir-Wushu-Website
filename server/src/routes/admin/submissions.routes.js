import mongoose from 'mongoose';
import { Router } from 'express';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { Enquiry } from '../../models/Enquiry.js';
import { Question } from '../../models/Question.js';
import { protect } from '../../middleware/auth.middleware.js';
import { requirePermission } from '../../middleware/rbac.middleware.js';

const router = Router();

router.post(
  '/enquiries',
  asyncHandler(async (req, res) => {
    const { fullName, email, phone, topic, message } = req.body;
    if (!fullName || !email || !message) {
      return res
        .status(400)
        .json({ status: 'error', error: 'Name, email, and message are required' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim())) {
      return res
        .status(400)
        .json({ status: 'error', error: 'Please provide a valid email address' });
    }
    await Enquiry.create({
      fullName: String(fullName).trim(),
      email: String(email).trim().toLowerCase(),
      phone: phone ? String(phone).trim() : '',
      topic: topic ? String(topic).trim() : '',
      message: String(message).trim(),
    });
    res.status(201).json({ status: 'success', message: 'Enquiry submitted successfully' });
  })
);

router.post(
  '/questions',
  asyncHandler(async (req, res) => {
    const { fullName, email, question, category } = req.body;
    if (!fullName || !email || !question) {
      return res
        .status(400)
        .json({ status: 'error', error: 'Name, email, and question are required' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim())) {
      return res
        .status(400)
        .json({ status: 'error', error: 'Please provide a valid email address' });
    }
    await Question.create({
      fullName: String(fullName).trim(),
      email: String(email).trim().toLowerCase(),
      question: String(question).trim(),
      category: category ? String(category).trim() : '',
    });
    res.status(201).json({ status: 'success', message: 'Question submitted successfully' });
  })
);

router.get(
  '/enquiries',
  protect,
  requirePermission('enquiries', 'view'),
  asyncHandler(async (req, res) => {
    const enquiries = await Enquiry.find().sort({ submittedAt: -1 });
    res.json({ status: 'success', results: enquiries.length, data: enquiries });
  })
);

router.delete(
  '/enquiries/:id',
  protect,
  requirePermission('enquiries', 'delete'),
  asyncHandler(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ status: 'error', error: 'Invalid ID' });
    }
    const enquiry = await Enquiry.findByIdAndDelete(req.params.id);
    if (!enquiry) return res.status(404).json({ status: 'error', error: 'Not found' });
    res.json({ status: 'success', message: 'Enquiry deleted' });
  })
);

router.get(
  '/questions',
  protect,
  requirePermission('questions', 'view'),
  asyncHandler(async (req, res) => {
    const questions = await Question.find().sort({ submittedAt: -1 });
    res.json({ status: 'success', results: questions.length, data: questions });
  })
);

router.delete(
  '/questions/:id',
  protect,
  requirePermission('questions', 'delete'),
  asyncHandler(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ status: 'error', error: 'Invalid ID' });
    }
    const question = await Question.findByIdAndDelete(req.params.id);
    if (!question) return res.status(404).json({ status: 'error', error: 'Not found' });
    res.json({ status: 'success', message: 'Question deleted' });
  })
);

export default router;
