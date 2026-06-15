// Shared pagination/sort parsing for list endpoints.
const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 100;

function parsePagination(query, allowedSortColumns, defaultSort) {
  let page = parseInt(query.page, 10);
  let limit = parseInt(query.limit, 10);

  if (!Number.isFinite(page) || page < 1) page = 1;
  if (!Number.isFinite(limit) || limit < 1) limit = DEFAULT_LIMIT;
  if (limit > MAX_LIMIT) limit = MAX_LIMIT;

  const offset = (page - 1) * limit;

  let sortBy = query.sortBy;
  if (!allowedSortColumns.includes(sortBy)) {
    sortBy = defaultSort;
  }

  let sortOrder = (query.sortOrder || 'asc').toLowerCase();
  if (sortOrder !== 'asc' && sortOrder !== 'desc') sortOrder = 'asc';

  return { page, limit, offset, sortBy, sortOrder };
}

function buildMeta({ page, limit, total }) {
  return {
    page,
    limit,
    total,
    totalPages: Math.max(1, Math.ceil(total / limit)),
  };
}

module.exports = { parsePagination, buildMeta };
