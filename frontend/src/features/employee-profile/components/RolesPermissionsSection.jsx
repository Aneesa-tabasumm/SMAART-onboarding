import { useEffect, useState } from 'react';
import { Pencil, X } from 'lucide-react';
import { Badge } from '../../../components/ui/Badge';
import { rolesApi } from '../api/employeeApi';

/**
 * Roles & Permissions section. Edits `intended_role_id` — becomes a real
 * `user_roles` assignment once the auth module exists (see CLAUDE.md).
 * Granular per-permission toggles are intentionally out of scope for now.
 */
export function RolesPermissionsSection({ profile, onSave, saving }) {
  const { employee } = profile;
  const [editing, setEditing] = useState(false);
  const [roles, setRoles] = useState([]);
  const [selectedRoleId, setSelectedRoleId] = useState(employee.intended_role_id);

  useEffect(() => {
    if (editing) rolesApi.list().then((res) => setRoles(res.data)).catch(() => setRoles([]));
  }, [editing]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onSave(selectedRoleId);
    setEditing(false);
  };

  if (!editing) {
    return (
      <div className="card">
        <div className="card-header">
          <h3>Roles &amp; permissions</h3>
          <button className="btn btn-secondary btn-sm" onClick={() => { setSelectedRoleId(employee.intended_role_id); setEditing(true); }}>
            <Pencil size={13} /> Edit
          </button>
        </div>
        <div className="card-body">
          <div className="kv-row">
            <dt>Assigned role</dt>
            <dd>{employee.intended_role_name ? <Badge tone="info">{employee.intended_role_name}</Badge> : '—'}</dd>
          </div>
          <p className="field-hint" style={{ marginTop: 'var(--space-3)' }}>
            Granular permission management will be available once the Auth module ships.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <div className="card-header">
        <h3>Roles &amp; permissions</h3>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setEditing(false)}><X size={14} /></button>
      </div>
      <div className="card-body">
        <div className="section-grid cols-2">
          {roles.map((role) => {
            const isSelected = selectedRoleId === role.id;
            return (
              <label
                key={role.id}
                className="card card-padded"
                style={{
                  display: 'flex', gap: 'var(--space-3)', alignItems: 'flex-start', cursor: 'pointer',
                  borderColor: isSelected ? 'var(--color-primary)' : 'var(--color-border)',
                  background: isSelected ? 'var(--color-primary-soft)' : 'var(--color-surface)',
                }}
              >
                <input type="radio" name="role" checked={isSelected} onChange={() => setSelectedRoleId(role.id)} style={{ marginTop: 4 }} />
                <div>
                  <h4>{role.name}</h4>
                  {role.description && <p style={{ marginTop: 4, color: 'var(--color-ink-muted)', fontSize: 12 }}>{role.description}</p>}
                </div>
              </label>
            );
          })}
        </div>
        <div className="form-actions">
          <button type="button" className="btn btn-secondary" onClick={() => setEditing(false)}>Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving…' : 'Save changes'}</button>
        </div>
      </div>
    </form>
  );
}
