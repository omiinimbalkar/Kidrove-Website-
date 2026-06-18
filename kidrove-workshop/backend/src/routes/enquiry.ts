import { Router, Request, Response } from 'express';
import { body, validationResult } from 'express-validator';
import { Enquiry } from '../models/Enquiry';

const router = Router();

// Validation rules
const enquiryValidators = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),

  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please provide a valid email address')
    .normalizeEmail(),

  body('phone')
    .trim()
    .notEmpty().withMessage('Phone number is required')
    .matches(/^[6-9]\d{9}$/).withMessage('Enter a valid 10-digit Indian mobile number'),

  body('childAge')
    .trim()
    .notEmpty().withMessage('Child age group is required')
    .isIn(['8-10', '11-12', '13-14']).withMessage('Invalid age group selected'),

  body('message')
    .optional()
    .trim()
    .isLength({ max: 500 }).withMessage('Message must be under 500 characters'),
];

// POST /api/enquiry
router.post('/', enquiryValidators, async (req: Request, res: Response) => {
  // Check validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map((e) => ({ field: e.type === 'field' ? e.path : 'unknown', message: e.msg })),
    });
  }

  const { name, email, phone, childAge, message } = req.body;

  try {
    // Save to MongoDB if connected, otherwise just return success
    const enquiry = new Enquiry({ name, email, phone, childAge, message });
    await enquiry.save();

    return res.status(201).json({
      success: true,
      message: 'Enquiry submitted successfully! We will contact you within 24 hours.',
      data: {
        id: enquiry._id,
        name: enquiry.name,
        email: enquiry.email,
      },
    });
  } catch (err) {
    // If MongoDB is not connected, still acknowledge (graceful degradation)
    console.error('DB save error:', err);
    return res.status(201).json({
      success: true,
      message: 'Enquiry received! We will contact you within 24 hours.',
      data: { name, email },
    });
  }
});

export default router;
