import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, CalendarClock, FileSpreadsheet, UserPlus, Wallet } from 'lucide-react';
import { employeeApi } from '../employee-profile/api/employeeApi';

const PLACEHOLDER_MODULES = [
  { label: 'Attendance', icon: CalendarClock, description: 'Clock-ins, shifts, and timesheets' },
  { label: 'Leave', icon: Briefcase, description: 'Leave requests and balances' },
  { label: 'Payroll', icon: Wallet, description: 'Salary runs and payslips' },
  { label: 'Recruitment', icon: FileSpreadsheet, description: 'Job openings and candidates' },
];

export function Dashboard() {
  const [employeeTotal, setEmployeeTotal] = useState(null);

  useEffect(() => {
    employeeApi.list({ page: 1, limit: 1 }).then((res) => setEmployeeTotal(res.meta?.total ?? 0)).catch(() => setEmployeeTotal(0));
  }, []);

  return (
    <div>
      <div className="page-header">
        <div>
          <span className="eyebrow">Overview</span>
          <h1>Dashboard</h1>
          <p>A quick look at onboarding and your workforce.</p>
        </div>
        <Link to="/onboarding/new" className="btn btn-primary">
          <UserPlus size={16} /> New Employee
        </Link>
      </div>

      <div className="section-grid cols-2" style={{ marginBottom: 'var(--space-6)' }}>
        <Link to="/onboarding" className="card card-padded" style={{ display: 'block' }}>
          <span className="eyebrow">Onboarding</span>
          <h2 style={{ marginTop: 8 }}>{employeeTotal === null ? '—' : employeeTotal}</h2>
          <p style={{ marginTop: 4 }}>
            Total employees · <span style={{ color: 'var(--color-primary)' }}>View all <ArrowRight size={12} style={{ verticalAlign: 'middle' }} /></span>
          </p>
        </Link>
      </div>

      <h3 style={{ marginBottom: 'var(--space-3)' }}>Coming soon</h3>
      <div className="section-grid cols-2">
        {PLACEHOLDER_MODULES.map(({ label, description, icon: Icon }) => (
          <div key={label} className="module-card">
            <div>
              <Icon size={20} style={{ color: 'var(--color-ink-faint)', marginBottom: 8 }} />
              <h4>{label}</h4>
              <p>{description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
