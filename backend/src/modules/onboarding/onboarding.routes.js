const express = require('express');
const controller = require('./onboarding.controller');
const validation = require('./onboarding.validation');
const validateRequest = require('../../middlewares/validateRequest');

const router = express.Router();

// AUTH_MIDDLEWARE_HERE — list in-progress onboarding drafts (resume entry points)
router.get('/', controller.listDrafts);

// AUTH_MIDDLEWARE_HERE — Step 1: create new onboarding draft ("+ New Employee")
router.post('/', validation.step1Body, validateRequest, controller.createDraft);

// AUTH_MIDDLEWARE_HERE — resume/edit a draft
router.get('/:employeeId', validation.employeeIdParam, validateRequest, controller.getDraft);

router.put(
  '/:employeeId/step1',
  [validation.employeeIdParam, ...validation.step1Body],
  validateRequest,
  controller.updateStep1
);

router.put(
  '/:employeeId/step2',
  [validation.employeeIdParam, ...validation.step2Body],
  validateRequest,
  controller.updateStep2
);

// Step 3 (documents) is handled by the documents module — see /api/employees/:employeeId/documents

router.put(
  '/:employeeId/step4',
  [validation.employeeIdParam, ...validation.step4Body],
  validateRequest,
  controller.updateStep4
);

// Step 5 — Review & submit
router.post('/:employeeId/submit', validation.employeeIdParam, validateRequest, controller.submit);

module.exports = router;
