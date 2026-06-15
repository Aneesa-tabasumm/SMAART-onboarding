import { useEffect, useState } from 'react';
import { Field, Input, Select } from '../../../../components/ui/Field';
import { Badge } from '../../../../components/ui/Badge';
import { departmentsApi, employeeApi } from '../../../employee-profile/api/employeeApi';

const EMPLOYMENT_TYPES = [
  { value: '', label: 'Select…' },
  { value: 'full_time', label: 'Full-time' },
  { value: 'part_time', label: 'Part-time' },
  { value: 'contract', label: 'Contract' },
  { value: 'intern', label: 'Intern' },
];

function buildInitialState(professionalInfo) {
  return {
    department_id: professionalInfo?.department_id || '',
    designation: professionalInfo?.designation || '',
    reporting_manager_id: professionalInfo?.reporting_manager_id || '',
    joining_date: professionalInfo?.joining_date || '',
    employment_type: professionalInfo?.employment_type || '',
  };
}

/**
 * Step 2 — Professional info. Shows the auto-generated employee ID (read-only),
 * department & reporting manager pulled from the live directory.
 */
export function Step2Professional({ draft, onSave, saving }) {
  const [values, setValues] = useState(() => buildInitialState(draft?.professionalInfo));
  const [departments, setDepartments] = useState([]);
  const [managers, setManagers] = useState([]);

  useEffect(() => {
    departmentsApi.list().then((res) => setDepartments(res.data)).catch(() => setDepartments([]));
    // Reporting manager candidates: active employees other than this one.
    employeeApi.list({ limit: 100, status: 'active' }).then((res) => {
      setManagers((res.data || []).filter((e) => e.id !== draft?.employee?.id));
    }).catch(() => setManagers([]));
  }, [draft?.employee?.id]);

  const handleChange = (field) => (e) => setValues((v) => ({ ...v, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...values };
    Object.keys(payload).forEach((key) => {
      if (payload[key] === '') payload[key] = null;
    });
    await onSave(2, payload);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3 style={{ marginBottom: 'var(--space-4)' }}>Professional information</h3>

      <div className="field" style={{ marginBottom: 'var(--space-4)' }}>
        <label>Employee ID</label>
        <div>
          <Badge tone="info">{draft?.employee?.employee_code}</Badge>
          <span className="field-hint" style={{ marginLeft: 8 }}>Auto-generated, year-based</span>
        </div>
      </div>

      <div className="form-grid">
        <Field label="Department" htmlFor="department_id">
          <Select id="department_id" value={values.department_id} onChange={handleChange('department_id')}>
            <option value="">Select…</option>
            {departments.map((d) => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
          </Select>
        </Field>

        <Field label="Designation" htmlFor="designation">
          <Input id="designation" value={values.designation} onChange={handleChange('designation')} placeholder="e.g. Software Engineer" />
        </Field>

        <Field label="Reporting manager" htmlFor="reporting_manager_id">
          <Select id="reporting_manager_id" value={values.reporting_manager_id} onChange={handleChange('reporting_manager_id')}>
            <option value="">None</option>
            {managers.map((m) => (
              <option key={m.id} value={m.id}>{m.full_name} ({m.employee_code})</option>
            ))}
          </Select>
        </Field>

        <Field label="Joining date" htmlFor="joining_date">
          <Input id="joining_date" type="date" value={values.joining_date} onChange={handleChange('joining_date')} />
        </Field>

        <Field label="Employment type" htmlFor="employment_type">
          <Select id="employment_type" value={values.employment_type} onChange={handleChange('employment_type')}>
            {EMPLOYMENT_TYPES.map((t) => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </Select>
        </Field>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? 'Saving…' : 'Save & continue'}
        </button>
      </div>
    </form>
  );
}
