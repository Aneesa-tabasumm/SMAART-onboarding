import { useNavigate } from 'react-router-dom';
import { Bell, Search } from 'lucide-react';

// Global search submits to the Onboarding page with a query param.
// AUTH_MIDDLEWARE_HERE — profile section will show the logged-in user once auth exists.
export function Topbar() {
  const navigate = useNavigate();

  const handleSearch = (e) => {
    if (e.key === 'Enter' && e.target.value.trim()) {
      navigate(`/onboarding?search=${encodeURIComponent(e.target.value.trim())}`);
    }
  };

  return (
    <header className="topbar">
      <div className="topbar-search">
        <Search size={16} />
        <input type="search" placeholder="Search employees…" onKeyDown={handleSearch} />
      </div>

      <div className="topbar-spacer" />

      <button className="topbar-icon-btn" aria-label="Notifications">
        <Bell size={18} />
        <span className="dot" />
      </button>

      <div className="topbar-profile">
        <div className="avatar">A</div>
        <div className="topbar-profile-meta">
          <span className="name">Admin User</span>
          <span className="role">HR Administrator</span>
        </div>
      </div>
    </header>
  );
}
