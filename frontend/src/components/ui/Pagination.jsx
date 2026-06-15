import { ChevronLeft, ChevronRight } from 'lucide-react';

// Shared pagination control. `meta` matches the backend's { page, limit, total, totalPages }.
export function Pagination({ meta, onPageChange }) {
  if (!meta) return null;
  const { page, limit, total, totalPages } = meta;

  const start = total === 0 ? 0 : (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);

  return (
    <div className="pagination">
      <span className="pagination-info">
        Showing {start}–{end} of {total}
      </span>
      <div className="pagination-controls">
        <button className="btn btn-secondary btn-sm" onClick={() => onPageChange(page - 1)} disabled={page <= 1}>
          <ChevronLeft size={14} /> Prev
        </button>
        <span className="pagination-info">
          Page {page} of {totalPages}
        </span>
        <button className="btn btn-secondary btn-sm" onClick={() => onPageChange(page + 1)} disabled={page >= totalPages}>
          Next <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}
