const { body, param, query } = require('express-validator');

const idParam = param('id').isInt({ min: 1 }).withMessage('id must be a positive integer');

const listQuery = [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
  query('search').optional().isString().trim().isLength({ max: 100 }),
  query('sortBy').optional().isString(),
  query('sortOrder').optional().isIn(['asc', 'desc', 'ASC', 'DESC']),
];

const personalInfoBody = [
  body('full_name').optional().isString().trim().isLength({ min: 1, max: 150 }),
  body('email').optional().isEmail(),
  body('phone').optional().isString().trim().isLength({ max: 20 }),
  body('dob').optional().isISO8601(),
  body('gender').optional().isString().trim().isLength({ max: 20 }),
  body('address_line1').optional().isString().trim().isLength({ max: 255 }),
  body('address_line2').optional().isString().trim().isLength({ max: 255 }),
  body('city').optional().isString().trim().isLength({ max: 100 }),
  body('state').optional().isString().trim().isLength({ max: 100 }),
  body('country').optional().isString().trim().isLength({ max: 100 }),
  body('postal_code').optional().isString().trim().isLength({ max: 20 }),
];

const professionalInfoBody = [
  body('department_id').optional({ nullable: true }).isInt({ min: 1 }),
  body('designation').optional().isString().trim().isLength({ max: 100 }),
  body('reporting_manager_id').optional({ nullable: true }).isInt({ min: 1 }),
  body('joining_date').optional().isISO8601(),
  body('employment_type').optional().isIn(['full_time', 'part_time', 'contract', 'intern']),
];

const roleAssignmentBody = [
  body('intended_role_id').isInt({ min: 1 }).withMessage('intended_role_id is required'),
];

module.exports = {
  idParam,
  listQuery,
  personalInfoBody,
  professionalInfoBody,
  roleAssignmentBody,
};
