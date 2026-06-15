import { NavLink } from 'react-router-dom';
import { LayoutGrid, UserPlus, CalendarClock, Wallet, FileSpreadsheet, Briefcase } from 'lucide-react';

// Sidebar nav. Onboarding is live; everything else is a disabled placeholder
// until that module is built (per CURRENT SCOPE).
const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: LayoutGrid, end: true },
  { to: '/onboarding', label: 'Onboarding', icon: UserPlus },
  { label: 'Attendance', icon: CalendarClock, disabled: true },
  { label: 'Leave', icon: Briefcase, disabled: true },
  { label: 'Payroll', icon: Wallet, disabled: true },
  { label: 'Recruitment', icon: FileSpreadsheet, disabled: true },
];

export function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span className="sidebar-logo-mark">S</span>
        <span className="sidebar-logo-text">SMAART-HR</span>
      </div>

      <nav className="sidebar-nav">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          if (item.disabled) {
            return (
              <span key={item.label} className="sidebar-link disabled" aria-disabled="true">
                <Icon size={18} />
                <span>{item.label}</span>
                <span className="sidebar-link-badge">Soon</span>
              </span>
            );
          }
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
