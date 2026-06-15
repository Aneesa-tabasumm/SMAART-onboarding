const pool = require('../../db/pool');

async function createStatus(employeeId, connection = pool) {
  await connection.query(
    `INSERT INTO onboarding_status (employee_id, current_step, step1_completed)
     VALUES (?, 2, TRUE)`,
    [employeeId]
  );
}

async function findStatusByEmployeeId(employeeId) {
  const [rows] = await pool.query(
    `SELECT * FROM onboarding_status WHERE employee_id = ? AND deleted_at IS NULL`,
    [employeeId]
  );
  return rows[0] || null;
}

// stepNumber: 1-5. Marks that step complete and advances current_step if needed.
async function markStepCompleted(employeeId, stepNumber, connection = pool) {
  const column = `step${stepNumber}_completed`;
  const nextStep = Math.min(stepNumber + 1, 5);

  await connection.query(
    `UPDATE onboarding_status
     SET ${column} = TRUE,
         current_step = GREATEST(current_step, ?)
     WHERE employee_id = ?`,
    [nextStep, employeeId]
  );
}

async function markSubmitted(employeeId, connection = pool) {
  await connection.query(
    `UPDATE onboarding_status
     SET is_submitted = TRUE, step5_completed = TRUE, submitted_at = NOW()
     WHERE employee_id = ?`,
    [employeeId]
  );
}

// List all draft (not yet submitted) onboarding employees — for "resume" entry points.
async function findAllDrafts() {
  const [rows] = await pool.query(
    `SELECT e.id AS employee_id, e.employee_code, e.full_name, e.email, os.current_step, os.created_at
     FROM onboarding_status os
     JOIN employees e ON e.id = os.employee_id AND e.deleted_at IS NULL
     WHERE os.is_submitted = FALSE AND os.deleted_at IS NULL
     ORDER BY os.updated_at DESC`
  );
  return rows;
}

module.exports = { createStatus, findStatusByEmployeeId, markStepCompleted, markSubmitted, findAllDrafts };
