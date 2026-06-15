const pool = require('../../db/pool');

async function findAll() {
  const [rows] = await pool.query(
    `SELECT id, name, description FROM roles WHERE deleted_at IS NULL ORDER BY id ASC`
  );
  return rows;
}

module.exports = { findAll };
