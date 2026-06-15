const pool = require('../../db/pool');

const ALLOWED_TYPES = ['photo', 'id_proof', 'certificate', 'resume', 'offer_letter'];

async function create({ employee_id, document_type, file_name, file_path, mime_type, file_size_bytes, uploaded_by = null }) {
  const [result] = await pool.query(
    `INSERT INTO employee_documents
       (employee_id, document_type, file_name, file_path, mime_type, file_size_bytes, uploaded_by)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [employee_id, document_type, file_name, file_path, mime_type, file_size_bytes, uploaded_by]
  );
  return result.insertId;
}

async function findByEmployee(employeeId) {
  const [rows] = await pool.query(
    `SELECT id, document_type, file_name, file_path, mime_type, file_size_bytes, created_at
     FROM employee_documents WHERE employee_id = ? AND deleted_at IS NULL
     ORDER BY created_at DESC`,
    [employeeId]
  );
  return rows;
}

async function findById(id) {
  const [rows] = await pool.query(
    `SELECT * FROM employee_documents WHERE id = ? AND deleted_at IS NULL`,
    [id]
  );
  return rows[0] || null;
}

async function softDelete(id) {
  await pool.query(`UPDATE employee_documents SET deleted_at = NOW() WHERE id = ?`, [id]);
}

module.exports = { ALLOWED_TYPES, create, findByEmployee, findById, softDelete };
