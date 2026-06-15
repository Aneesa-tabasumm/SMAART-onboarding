// Generates year-based employee codes: EMP-2026-0001, EMP-2026-0002, ...
async function generateEmployeeCode(connection) {
  const year = new Date().getFullYear();
  const prefix = `EMP-${year}-`;

  const [rows] = await connection.query(
    `SELECT employee_code FROM employees
     WHERE employee_code LIKE ?
     ORDER BY employee_code DESC
     LIMIT 1`,
    [`${prefix}%`]
  );

  let nextSeq = 1;
  if (rows.length > 0) {
    const lastCode = rows[0].employee_code; // e.g. EMP-2026-0007
    const lastSeq = parseInt(lastCode.split('-')[2], 10);
    if (Number.isFinite(lastSeq)) nextSeq = lastSeq + 1;
  }

  return `${prefix}${String(nextSeq).padStart(4, '0')}`;
}

module.exports = { generateEmployeeCode };
