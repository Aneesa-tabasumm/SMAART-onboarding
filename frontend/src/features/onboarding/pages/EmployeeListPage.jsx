import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Plus, Search } from 'lucide-react';
import { employeeApi } from '../../employee-profile/api/employeeApi';
import { EmployeeTable } from '../components/EmployeeTable';
import { Pagination } from '../../../components/ui/Pagination';
import { EmptyState, LoadingState } from '../../../components/ui/EmptyState';

/**
 * Onboarding list page. Search/sort/pagination are server-side.
 * Row click: drafts resume the wizard, everyone else opens the profile page.
 */
export function EmployeeListPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [data, setData] = useState({ rows: [], meta: null });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const page = Number(searchParams.get('page') || 1);
  const search = searchParams.get('search') || '';
  const sortBy = searchParams.get('sortBy') || 'created_at';
  const sortOrder = searchParams.get('sortOrder') || 'desc';

  useEffect(() => {
    setLoading(true);
    setError(null);
    employeeApi
      .list({ page, limit: 10, search: search || undefined, sortBy, sortOrder })
      .then((res) => setData({ rows: res.data, meta: res.meta }))
      .catch(() => setError('Could not load employees. Please try again.'))
      .finally(() => setLoading(false));
  }, [page, search, sortBy, sortOrder]);

  const updateParams = (patch) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(patch).forEach(([key, value]) => {
      if (value === undefined || value === '') next.delete(key);
      else next.set(key, value);
    });
    if (!('page' in patch)) next.set('page', '1');
    setSearchParams(next);
  };

  const handleRowClick = (row) => {
    if (row.status === 'draft') navigate(`/onboarding/${row.id}`);
    else navigate(`/employees/${row.id}`);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <span className="eyebrow">Onboarding</span>
          <h1>Onboarding</h1>
          <p>Start a new onboarding, or resume one already in progress.</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/onboarding/new')}>
          <Plus size={16} /> New Employee
        </button>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="topbar-search" style={{ maxWidth: 320 }}>
            <Search size={16} />
            <input
              type="search"
              placeholder="Search by name, email, or ID…"
              defaultValue={search}
              onKeyDown={(e) => {
                if (e.key === 'Enter') updateParams({ search: e.target.value.trim() });
              }}
            />
          </div>
          {data.meta && <span className="pagination-info">{data.meta.total} total</span>}
        </div>

        {loading ? (
          <LoadingState label="Loading employees…" />
        ) : error ? (
          <EmptyState title="Something went wrong" description={error} />
        ) : data.rows.length === 0 ? (
          <EmptyState
            title={search ? 'No matches found' : 'No employees yet'}
            description={search ? `Nothing matches "${search}".` : 'Start onboarding to add your first employee.'}
            action={
              <button className="btn btn-primary" onClick={() => navigate('/onboarding/new')}>
                <Plus size={16} /> New Employee
              </button>
            }
          />
        ) : (
          <>
            <EmployeeTable
              rows={data.rows}
              sort={{ sortBy, sortOrder }}
              onSortChange={(s) => updateParams(s)}
              onRowClick={handleRowClick}
            />
            <Pagination meta={data.meta} onPageChange={(p) => updateParams({ page: p })} />
          </>
        )}
      </div>
    </div>
  );
}
