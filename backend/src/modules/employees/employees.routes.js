const express = require('express');
const controller = require('./employees.controller');
const validation = require('./employees.validation');
const validateRequest = require('../../middlewares/validateRequest');

const router = express.Router();

// AUTH_MIDDLEWARE_HERE — Employee Directory: list, search, sort, paginate
router.get('/', validation.listQuery, validateRequest, controller.list);

// AUTH_MIDDLEWARE_HERE — Employee Profile page (full record with all sections)
router.get('/:id', validation.idParam, validateRequest, controller.getProfile);

// AUTH_MIDDLEWARE_HERE — Profile section edits
router.put(
  '/:id/personal-info',
  [validation.idParam, ...validation.personalInfoBody],
  validateRequest,
  controller.updatePersonalInfo
);

router.put(
  '/:id/professional-info',
  [validation.idParam, ...validation.professionalInfoBody],
  validateRequest,
  controller.updateProfessionalInfo
);

router.put(
  '/:id/role',
  [validation.idParam, ...validation.roleAssignmentBody],
  validateRequest,
  controller.updateRole
);

module.exports = router;
