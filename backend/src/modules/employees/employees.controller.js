const employeesService = require('./employees.service');
const employeesModel = require('./employees.model');
const { success, error } = require('../../utils/apiResponse');
const { parsePagination, buildMeta } = require('../../utils/pagination');

async function list(req, res, next) {
  try {
    const { page, limit, offset, sortBy, sortOrder } = parsePagination(
      req.query, employeesModel.SORTABLE_COLUMNS, 'created_at'
    );
    const search = req.query.search ? String(req.query.search).trim() : undefined;

    const { rows, total } = await employeesService.listEmployees({ search, page, limit, offset, sortBy, sortOrder });
    return success(res, rows, buildMeta({ page, limit, total }));
  } catch (err) {
    next(err);
  }
}

async function getProfile(req, res, next) {
  try {
    const profile = await employeesService.getEmployeeProfile(req.params.id);
    if (!profile) return error(res, 404, 'Employee not found.');
    return success(res, profile);
  } catch (err) {
    next(err);
  }
}

async function updatePersonalInfo(req, res, next) {
  try {
    const profile = await employeesService.updatePersonalInfoSection(req.params.id, req.body);
    if (!profile) return error(res, 404, 'Employee not found.');
    return success(res, profile);
  } catch (err) {
    next(err);
  }
}

async function updateProfessionalInfo(req, res, next) {
  try {
    const profile = await employeesService.updateProfessionalInfoSection(req.params.id, req.body);
    if (!profile) return error(res, 404, 'Employee not found.');
    return success(res, profile);
  } catch (err) {
    next(err);
  }
}

async function updateRole(req, res, next) {
  try {
    const profile = await employeesService.updateRoleAssignment(req.params.id, req.body.intended_role_id);
    if (!profile) return error(res, 404, 'Employee not found.');
    return success(res, profile);
  } catch (err) {
    next(err);
  }
}

module.exports = { list, getProfile, updatePersonalInfo, updateProfessionalInfo, updateRole };
