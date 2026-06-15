const pool = require('../../db/pool');
const storage = require('../../storage/storageProvider');

const SORTABLE_COLUMNS = ['full_name', 'employee_code', 'email', 'status', 'created_at'];

// Employee Directory list: search across name/email/code, paginated, sorted, with total count.
async function findAndCountAll({ search, offset, limit, sortBy, sortOrder }) {
  const sortColumn = SORTABLE_COLUMNS.includes(sortBy) ? sortBy : 'created_at';
  const direction = sortOrder === 'desc' ? 'DESC' : 'ASC';

  const where = ['e.deleted_at IS NULL'];
  const params = [];

  if (search) {
    where.push('(e.full_name LIKE ? OR e.email LIKE ? OR e.employee_code LIKE ?)');
    const like = `%${search}%`;
    params.push(like, like, like);
  }

  const whereClause = where.join(' AND ');

  const [countRows] = await pool.query(
    `SELECT COUNT(*) AS total FROM employees e WHERE ${whereClause}`,
    params
  );
  const total = countRows[0].total;

  const [rows] = await pool.query(
    `SELECT
        e.id, e.employee_code, e.full_name, e.email, e.phone, e.status, e.created_at,
        ppi.designation, d.name AS department_name
     FROM employees e
     LEFT JOIN employee_professional_info ppi ON ppi.employee_id = e.id AND ppi.deleted_at IS NULL
     LEFT JOIN departments d ON d.id = ppi.department_id AND d.deleted_at IS NULL
     WHERE ${whereClause}
     ORDER BY e.${sortColumn} ${direction}
     LIMIT ? OFFSET ?`,
    [...params, limit, offset]
  );

  return { rows, total };
}

// Full profile for Employee Profile page: core + personal + professional + documents + intended role.
async function findFullProfileById(id) {
  const [empRows] = await pool.query(
    `SELECT e.*, r.name AS intended_role_name
     FROM employees e
     LEFT JOIN roles r ON r.id = e.intended_role_id
     WHERE e.id = ? AND e.deleted_at IS NULL`,
    [id]
  );
  if (empRows.length === 0) return null;
  const employee = empRows[0];

  const [personalRows] = await pool.query(
    `SELECT * FROM employee_personal_info WHERE employee_id = ? AND deleted_at IS NULL`,
    [id]
  );

  const [professionalRows] = await pool.query(
    `SELECT ppi.*, d.name AS department_name, m.full_name AS reporting_manager_name
     FROM employee_professional_info ppi
     LEFT JOIN departments d ON d.id = ppi.department_id AND d.deleted_at IS NULL
     LEFT JOIN employees m ON m.id = ppi.reporting_manager_id AND m.deleted_at IS NULL
     WHERE ppi.employee_id = ? AND ppi.deleted_at IS NULL`,
    [id]
  );

  const [documentRows] = await pool.query(
    `SELECT id, document_type, file_name, file_path, mime_type, file_size_bytes, created_at
     FROM employee_documents WHERE employee_id = ? AND deleted_at IS NULL
     ORDER BY created_at DESC`,
    [id]
  );

  return {
    employee,
    personalInfo: personalRows[0] || null,
    professionalInfo: professionalRows[0] || null,
    documents: documentRows.map((d) => ({ ...d, url: storage.getUrl(d.file_path) })),
  };
}

async function findById(id) {
  const [rows] = await pool.query(
    `SELECT * FROM employees WHERE id = ? AND deleted_at IS NULL`,
    [id]
  );
  return rows[0] || null;
}

async function create({ employee_code, full_name, email, phone, status = 'draft' }, connection = pool) {
  const [result] = await connection.query(
    `INSERT INTO employees (employee_code, full_name, email, phone, status)
     VALUES (?, ?, ?, ?, ?)`,
    [employee_code, full_name, email, phone || null, status]
  );
  return result.insertId;
}

async function updateBasicInfo(id, { full_name, email, phone, status }, connection = pool) {
  const fields = [];
  const params = [];
  if (full_name !== undefined) { fields.push('full_name = ?'); params.push(full_name); }
  if (email !== undefined) { fields.push('email = ?'); params.push(email); }
  if (phone !== undefined) { fields.push('phone = ?'); params.push(phone); }
  if (status !== undefined) { fields.push('status = ?'); params.push(status); }
  if (fields.length === 0) return;

  params.push(id);
  await connection.query(`UPDATE employees SET ${fields.join(', ')} WHERE id = ?`, params);
}

async function updateIntendedRole(id, intended_role_id, connection = pool) {
  await connection.query(
    `UPDATE employees SET intended_role_id = ? WHERE id = ?`,
    [intended_role_id, id]
  );
}

// Upsert pattern: insert personal info row if it doesn't exist yet, else update.
async function upsertPersonalInfo(employeeId, data, connection = pool) {
  const [existing] = await connection.query(
    `SELECT id FROM employee_personal_info WHERE employee_id = ?`,
    [employeeId]
  );

  const fields = ['dob', 'gender', 'address_line1', 'address_line2', 'city', 'state', 'country', 'postal_code', 'photo_document_id'];
  const values = fields.map((f) => (data[f] !== undefined ? data[f] : null));

  if (existing.length === 0) {
    await connection.query(
      `INSERT INTO employee_personal_info (employee_id, ${fields.join(', ')})
       VALUES (?, ${fields.map(() => '?').join(', ')})`,
      [employeeId, ...values]
    );
  } else {
    const setClause = fields.map((f) => `${f} = COALESCE(?, ${f})`).join(', ');
    await connection.query(
      `UPDATE employee_personal_info SET ${setClause} WHERE employee_id = ?`,
      [...values, employeeId]
    );
  }
}

async function upsertProfessionalInfo(employeeId, data, connection = pool) {
  const [existing] = await connection.query(
    `SELECT id FROM employee_professional_info WHERE employee_id = ?`,
    [employeeId]
  );

  const fields = ['department_id', 'designation', 'reporting_manager_id', 'joining_date', 'employment_type'];
  const values = fields.map((f) => (data[f] !== undefined ? data[f] : null));

  if (existing.length === 0) {
    await connection.query(
      `INSERT INTO employee_professional_info (employee_id, ${fields.join(', ')})
       VALUES (?, ${fields.map(() => '?').join(', ')})`,
      [employeeId, ...values]
    );
  } else {
    const setClause = fields.map((f) => `${f} = COALESCE(?, ${f})`).join(', ');
    await connection.query(
      `UPDATE employee_professional_info SET ${setClause} WHERE employee_id = ?`,
      [...values, employeeId]
    );
  }
}

module.exports = {
  SORTABLE_COLUMNS,
  findAndCountAll,
  findFullProfileById,
  findById,
  create,
  updateBasicInfo,
  updateIntendedRole,
  upsertPersonalInfo,
  upsertProfessionalInfo,
};
