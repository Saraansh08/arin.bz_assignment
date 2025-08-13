import { body, param, query } from 'express-validator';

export const listCampaignsValidator = [
  query('name').optional().trim().isLength({ min: 1, max: 100 }).withMessage('name up to 100 chars')
];

const numericInt = (field) => body(field)
  .isInt({ min: 0 }).withMessage(`${field} must be a non-negative integer`)
  .toInt();

export const createCampaignValidator = [
  body('campaign_name')
    .trim()
    .isLength({ min: 1, max: 100 }).withMessage('campaign_name 1-100 chars'),
  body('date')
    .isISO8601({ strict: true }).withMessage('date must be YYYY-MM-DD')
    .toDate(),
  numericInt('impressions'),
  numericInt('clicks'),
  numericInt('conversions')
];

export const updateCampaignValidator = [
  param('id').isInt({ min: 1 }).withMessage('id must be a positive integer').toInt(),
  body('campaign_name').optional().trim().isLength({ min: 1, max: 100 }),
  body('date').optional().isISO8601({ strict: true }).toDate(),
  body('impressions').optional().isInt({ min: 0 }).toInt(),
  body('clicks').optional().isInt({ min: 0 }).toInt(),
  body('conversions').optional().isInt({ min: 0 }).toInt()
];

export const idParamValidator = [
  param('id').isInt({ min: 1 }).withMessage('id must be a positive integer').toInt()
];
