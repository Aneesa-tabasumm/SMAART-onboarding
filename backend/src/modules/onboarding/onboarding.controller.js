const onboardingService = require('./onboarding.service');
const { success, created, error } = require('../../utils/apiResponse');

// POST /api/onboarding  — Step 1: create draft
async function createDraft(req, res, next) {
  try {
    const profile = await onboardingService.createDraft(req.body);
    return created(res, profile);
  } catch (err) {
    next(err);
  }
}

// GET /api/onboarding/:employeeId — resume / edit-previous-step
async function getDraft(req, res, next) {
  try {
    const draft = await onboardingService.getDraft(req.params.employeeId);
    if (!draft) return error(res, 404, 'Onboarding draft not found.');
    return success(res, draft);
  } catch (err) {
    next(err);
  }
}

// GET /api/onboarding — list in-progress drafts
async function listDrafts(req, res, next) {
  try {
    const drafts = await onboardingService.listDrafts();
    return success(res, drafts);
  } catch (err) {
    next(err);
  }
}

// PUT /api/onboarding/:employeeId/step1
async function updateStep1(req, res, next) {
  try {
    const draft = await onboardingService.updateStep1(req.params.employeeId, req.body);
    if (!draft) return error(res, 404, 'Onboarding draft not found.');
    return success(res, draft);
  } catch (err) {
    next(err);
  }
}

// PUT /api/onboarding/:employeeId/step2
async function updateStep2(req, res, next) {
  try {
    const draft = await onboardingService.updateStep2(req.params.employeeId, req.body);
    if (!draft) return error(res, 404, 'Onboarding draft not found.');
    return success(res, draft);
  } catch (err) {
    next(err);
  }
}

// PUT /api/onboarding/:employeeId/step4
async function updateStep4(req, res, next) {
  try {
    const draft = await onboardingService.updateStep4(req.params.employeeId, req.body.intended_role_id);
    if (!draft) return error(res, 404, 'Onboarding draft not found.');
    return success(res, draft);
  } catch (err) {
    next(err);
  }
}

// POST /api/onboarding/:employeeId/submit — Step 5
async function submit(req, res, next) {
  try {
    const result = await onboardingService.submit(req.params.employeeId);
    if (!result) return error(res, 404, 'Onboarding draft not found.');
    return success(res, result);
  } catch (err) {
    next(err);
  }
}

module.exports = { createDraft, getDraft, listDrafts, updateStep1, updateStep2, updateStep4, submit };
