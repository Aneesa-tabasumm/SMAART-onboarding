const pool = require('../../db/pool');

async function findAll() {
  const [rows] = await pool.query(
    `SELECT id, name, description FROM departments WHERE deleted_at IS NULL ORDER BY name ASC`
  );
  return rows;
}

module.exports = { findAll };
