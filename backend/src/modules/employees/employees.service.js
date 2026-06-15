const employeesModel = require('./employees.model');

async function listEmployees({ search, page, limit, offset, sortBy, sortOrder }) {
  const { rows, total } = await employeesModel.findAndCountAll({ search, offset, limit, sortBy, sortOrder });
  return { rows, total, page, limit };
}

async function getEmployeeProfile(id) {
  return employeesModel.findFullProfileById(id);
}

async function updatePersonalInfoSection(employeeId, payload) {
  const { full_name, email, phone, ...personalFields } = payload;
  await employeesModel.updateBasicInfo(employeeId, { full_name, email, phone });
  await employeesModel.upsertPersonalInfo(employeeId, personalFields);
  return employeesModel.findFullProfileById(employeeId);
}

async function updateProfessionalInfoSection(employeeId, payload) {
  await employeesModel.upsertProfessionalInfo(employeeId, payload);
  return employeesModel.findFullProfileById(employeeId);
}

async function updateRoleAssignment(employeeId, intendedRoleId) {
  await employeesModel.updateIntendedRole(employeeId, intendedRoleId);
  return employeesModel.findFullProfileById(employeeId);
}

module.exports = {
  listEmployees,
  getEmployeeProfile,
  updatePersonalInfoSection,
  updateProfessionalInfoSection,
  updateRoleAssignment,
};
