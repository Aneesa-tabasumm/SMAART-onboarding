const { body, param } = require('express-validator');

const employeeIdParam = param('employeeId').isInt({ min: 1 }).withMessage('employeeId must be a positive integer');

// Step 1 — Personal
const step1Body = [
  body('full_name').notEmpty().isString().trim().isLength({ min: 1, max: 150 }),
  body('email').notEmpty().isEmail(),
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

// Step 2 — Professional
const step2Body = [
  body('department_id').optional({ nullable: true }).isInt({ min: 1 }),
  body('designation').optional().isString().trim().isLength({ max: 100 }),
  body('reporting_manager_id').optional({ nullable: true }).isInt({ min: 1 }),
  body('joining_date').optional().isISO8601(),
  body('employment_type').optional().isIn(['full_time', 'part_time', 'contract', 'intern']),
];

// Step 4 — Role assignment
const step4Body = [
  body('intended_role_id').isInt({ min: 1 }).withMessage('intended_role_id is required'),
];

module.exports = { employeeIdParam, step1Body, step2Body, step4Body };
