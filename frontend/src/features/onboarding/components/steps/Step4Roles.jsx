import { useEffect, useState } from 'react';
import { rolesApi } from '../../../employee-profile/api/employeeApi';

const ROLE_DESCRIPTIONS = {
  Employee: 'Standard self-service access — profile, documents, requests.',
  Manager: 'Everything an Employee has, plus visibility into their team.',
  HR: 'Manage onboarding, employee records, and org structure.',
  Admin: 'Full system access, including configuration and permissions.',
};

/**
 * Step 4 — Role assignment. Stores the chosen role as `intended_role_id` on
 * the employee. This becomes a real `user_roles` entry once auth is built —
 * see CLAUDE.md "auth-prep" notes.
 */
export function Step4Roles({ draft, onSave, onBack, saving }) {
  const [roles, setRoles] = useState([]);
  const [selectedRoleId, setSelectedRoleId] = useState(draft?.employee?.intended_role_id || null);
  const [error, setError] = useState(null);

  useEffect(() => {
    rolesApi.list().then((res) => setRoles(res.data)).catch(() => setRoles([]));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedRoleId) {
      setError('Select a role to continue.');
      return;
    }
    await onSave(4, { intended_role_id: selectedRoleId });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3 style={{ marginBottom: 'var(--space-2)' }}>Role assignment</h3>
      <p style={{ color: 'var(--color-ink-muted)', marginBottom: 'var(--space-4)' }}>
        Choose the access level for this employee. Granular permissions can be fine-tuned later from their profile.
      </p>

      <div className="section-grid cols-2">
        {roles.map((role) => {
          const isSelected = selectedRoleId === role.id;
          return (
            <label
              key={role.id}
              className="card card-padded"
              style={{
                display: 'flex',
                gap: 'var(--space-3)',
                alignItems: 'flex-start',
                cursor: 'pointer',
                borderColor: isSelected ? 'var(--color-primary)' : 'var(--color-border)',
                background: isSelected ? 'var(--color-primary-soft)' : 'var(--color-surface)',
              }}
            >
              <input
                type="radio"
                name="role"
                value={role.id}
                checked={isSelected}
                onChange={() => setSelectedRoleId(role.id)}
                style={{ marginTop: 4 }}
              />
              <div>
                <h4>{role.name}</h4>
                <p style={{ marginTop: 4, color: 'var(--color-ink-muted)', fontSize: 12 }}>
                  {role.description || ROLE_DESCRIPTIONS[role.name]}
                </p>
              </div>
            </label>
          );
        })}
      </div>

      {error && <p className="field-error" style={{ marginTop: 'var(--space-3)' }}>{error}</p>}

      <div className="form-actions split">
        <button type="button" className="btn btn-secondary" onClick={onBack}>Back</button>
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? 'Saving…' : 'Save & continue'}
        </button>
      </div>
    </form>
  );
}
