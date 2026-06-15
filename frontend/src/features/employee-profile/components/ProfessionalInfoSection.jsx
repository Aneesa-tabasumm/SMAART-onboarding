import { useEffect, useState } from 'react';
import { Pencil, X } from 'lucide-react';
import { Field, Input, Select } from '../../../components/ui/Field';
import { Badge } from '../../../components/ui/Badge';
import { departmentsApi, employeeApi } from '../api/employeeApi';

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

function Row({ label, value }) {
  return (
    <div className="kv-row">
      <dt>{label}</dt>
      <dd>{value || '—'}</dd>
    </div>
  );
}

export function ProfessionalInfoSection({ profile, onSave, saving }) {
  const { employee, professionalInfo } = profile;
  const [editing, setEditing] = useState(false);
  const [values, setValues] = useState(() => buildInitialState(professionalInfo));
  const [departments, setDepartments] = useState([]);
  const [managers, setManagers] = useState([]);

  useEffect(() => {
    if (!editing) return;
    departmentsApi.list().then((res) => setDepartments(res.data)).catch(() => setDepartments([]));
    employeeApi.list({ limit: 100 }).then((res) => {
      setManagers((res.data || []).filter((e) => e.id !== employee.id));
    }).catch(() => setManagers([]));
  }, [editing, employee.id]);

  const startEdit = () => {
    setValues(buildInitialState(professionalInfo));
    setEditing(true);
  };

  const handleChange = (field) => (e) => setValues((v) => ({ ...v, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...values };
    Object.keys(payload).forEach((key) => { if (payload[key] === '') payload[key] = null; });
    await onSave(payload);
    setEditing(false);
  };

  if (!editing) {
    return (
      <div className="card">
        <div className="card-header">
          <h3>Professional information</h3>
          <button className="btn btn-secondary btn-sm" onClick={startEdit}><Pencil size={13} /> Edit</button>
        </div>
        <div className="card-body">
          <dl className="kv-list">
            <Row label="Employee ID" value={<Badge tone="info">{employee.employee_code}</Badge>} />
            <Row label="Department" value={professionalInfo?.department_name} />
            <Row label="Designation" value={professionalInfo?.designation} />
            <Row label="Reporting manager" value={professionalInfo?.reporting_manager_name} />
            <Row label="Joining date" value={professionalInfo?.joining_date} />
            <Row label="Employment type" value={professionalInfo?.employment_type?.replace('_', ' ')} />
          </dl>
        </div>
      </div>
    );
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <div className="card-header">
        <h3>Professional information</h3>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setEditing(false)}><X size={14} /></button>
      </div>
      <div className="card-body">
        <div className="form-grid">
          <Field label="Department" htmlFor="department_id">
            <Select id="department_id" value={values.department_id} onChange={handleChange('department_id')}>
              <option value="">Select…</option>
              {departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
            </Select>
          </Field>
          <Field label="Designation" htmlFor="designation">
            <Input id="designation" value={values.designation} onChange={handleChange('designation')} />
          </Field>
          <Field label="Reporting manager" htmlFor="reporting_manager_id">
            <Select id="reporting_manager_id" value={values.reporting_manager_id} onChange={handleChange('reporting_manager_id')}>
              <option value="">None</option>
              {managers.map((m) => <option key={m.id} value={m.id}>{m.full_name} ({m.employee_code})</option>)}
            </Select>
          </Field>
          <Field label="Joining date" htmlFor="joining_date">
            <Input id="joining_date" type="date" value={values.joining_date} onChange={handleChange('joining_date')} />
          </Field>
          <Field label="Employment type" htmlFor="employment_type">
            <Select id="employment_type" value={values.employment_type} onChange={handleChange('employment_type')}>
              {EMPLOYMENT_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
            </Select>
          </Field>
        </div>
        <div className="form-actions">
          <button type="button" className="btn btn-secondary" onClick={() => setEditing(false)}>Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving…' : 'Save changes'}</button>
        </div>
      </div>
    </form>
  );
}
