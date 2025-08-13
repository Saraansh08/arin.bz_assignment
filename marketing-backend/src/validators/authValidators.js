import { body } from 'express-validator';

export const signupValidator = [
  body('username')
    .trim()
    .isLength({ min: 3, max: 50 }).withMessage('Username must be 3-50 chars')
    .matches(/^[a-zA-Z0-9_\.\-]+$/).withMessage('Username may contain letters, numbers, underscore, dot, dash'),
  body('email')
    .trim()
    .isEmail().withMessage('Valid email required')
    .isLength({ max: 100 }).withMessage('Email too long')
    .normalizeEmail(),
  body('password')
    .isLength({ min: 8 }).withMessage('Password must be at least 8 characters')
];

export const loginValidator = [
  body('email').trim().isEmail().withMessage('Valid email required').normalizeEmail(),
  body('password').isString().withMessage('Password is required')
];