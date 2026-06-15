const pool = require('../../db/pool');
const employeesModel = require('../employees/employees.model');
const onboardingModel = require('./onboarding.model');
const { generateEmployeeCode } = require('../../utils/employeeCode');

// Step 1: create the employee draft from Personal Info. Wraps in a transaction
// since it touches employees + employee_personal_info + onboarding_status.
async function createDraft(personalInfo) {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    const employee_code = await generateEmployeeCode(connection);
    const employeeId = await employeesModel.create(
      {
        employee_code,
        full_name: personalInfo.full_name,
        email: personalInfo.email,
        phone: personalInfo.phone,
        status: 'draft',
      },
      connection
    );

    await employeesModel.upsertPersonalInfo(employeeId, personalInfo, connection);
    await onboardingModel.createStatus(employeeId, connection);

    await connection.commit();
    return employeesModel.findFullProfileById(employeeId);
  } catch (err) {
    await connection.rollback();
    throw err;
  } finally {
    connection.release();
  }
}

// Resume: full profile + onboarding progress, for "edit previous step" / "resume draft".
async function getDraft(employeeId) {
  const profile = await employeesModel.findFullProfileById(employeeId);
  if (!profile) return null;

  const status = await onboardingModel.findStatusByEmployeeId(employeeId);
  return { ...profile, onboardingStatus: status };
}

// Step 1 edit (after draft already exists)
async function updateStep1(employeeId, personalInfo) {
  const employee = await employeesModel.findById(employeeId);
  if (!employee) return null;

  await employeesModel.updateBasicInfo(employeeId, {
    full_name: personalInfo.full_name,
    email: personalInfo.email,
    phone: personalInfo.phone,
  });
  await employeesModel.upsertPersonalInfo(employeeId, personalInfo);
  await onboardingModel.markStepCompleted(employeeId, 1);

  return getDraft(employeeId);
}

// Step 2: Professional Info
async function updateStep2(employeeId, professionalInfo) {
  const employee = await employeesModel.findById(employeeId);
  if (!employee) return null;

  await employeesModel.upsertProfessionalInfo(employeeId, professionalInfo);
  await onboardingModel.markStepCompleted(employeeId, 2);

  return getDraft(employeeId);
}

// Step 4: Role assignment
async function updateStep4(employeeId, intendedRoleId) {
  const employee = await employeesModel.findById(employeeId);
  if (!employee) return null;

  await employeesModel.updateIntendedRole(employeeId, intendedRoleId);
  await onboardingModel.markStepCompleted(employeeId, 4);

  return getDraft(employeeId);
}

// Step 5: Review & submit — flips employee status to 'active' and locks onboarding as submitted.
async function submit(employeeId) {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    const employee = await employeesModel.findById(employeeId);
    if (!employee) {
      await connection.rollback();
      return null;
    }

    await employeesModel.updateBasicInfo(employeeId, { status: 'active' }, connection);
    await onboardingModel.markSubmitted(employeeId, connection);

    await connection.commit();
    return getDraft(employeeId);
  } catch (err) {
    await connection.rollback();
    throw err;
  } finally {
    connection.release();
  }
}

async function listDrafts() {
  return onboardingModel.findAllDrafts();
}

module.exports = { createDraft, getDraft, updateStep1, updateStep2, updateStep4, submit, listDrafts };
