import { ChevronDown, ChevronUp } from 'lucide-react';
import { StatusBadge } from '../../../components/ui/Badge';

const COLUMNS = [
  { key: 'employee_code', label: 'ID' },
  { key: 'full_name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'department_name', label: 'Department', sortable: false },
  { key: 'designation', label: 'Designation', sortable: false },
  { key: 'status', label: 'Status' },
];

/**
 * Shared employee table for both the Onboarding list and Employee Directory.
 * `sort` / `onSortChange` drive server-side sorting (matches employees.SORTABLE_COLUMNS).
 */
export function EmployeeTable({ rows, sort, onSortChange, onRowClick }) {
  const handleHeaderClick = (col) => {
    if (col.sortable === false) return;
    const nextOrder = sort.sortBy === col.key && sort.sortOrder === 'asc' ? 'desc' : 'asc';
    onSortChange({ sortBy: col.key, sortOrder: nextOrder });
  };

  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            {COLUMNS.map((col) => (
              <th
                key={col.key}
                className={col.sortable === false ? '' : 'sortable'}
                onClick={() => handleHeaderClick(col)}
              >
                {col.label}
                {sort.sortBy === col.key && (
                  <span className="sort-arrow">
                    {sort.sortOrder === 'asc' ? <ChevronUp size={11} /> : <ChevronDown size={11} />}
                  </span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} onClick={() => onRowClick(row)}>
              <td><span className="employee-code">{row.employee_code}</span></td>
              <td>{row.full_name}</td>
              <td>{row.email}</td>
              <td>{row.department_name || '—'}</td>
              <td>{row.designation || '—'}</td>
              <td><StatusBadge status={row.status} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
