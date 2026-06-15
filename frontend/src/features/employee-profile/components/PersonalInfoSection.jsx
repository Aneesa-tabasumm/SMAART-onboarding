import { useState } from 'react';
import { Pencil, X } from 'lucide-react';
import { Field, Input, Select } from '../../../components/ui/Field';

const GENDER_OPTIONS = ['', 'Female', 'Male', 'Non-binary', 'Prefer not to say'];

function buildInitialState(employee, personalInfo) {
  return {
    full_name: employee.full_name || '',
    email: employee.email || '',
    phone: employee.phone || '',
    dob: personalInfo?.dob || '',
    gender: personalInfo?.gender || '',
    address_line1: personalInfo?.address_line1 || '',
    address_line2: personalInfo?.address_line2 || '',
    city: personalInfo?.city || '',
    state: personalInfo?.state || '',
    country: personalInfo?.country || '',
    postal_code: personalInfo?.postal_code || '',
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

export function PersonalInfoSection({ profile, onSave, saving }) {
  const { employee, personalInfo } = profile;
  const [editing, setEditing] = useState(false);
  const [values, setValues] = useState(() => buildInitialState(employee, personalInfo));
  const [errors, setErrors] = useState({});

  const startEdit = () => {
    setValues(buildInitialState(employee, personalInfo));
    setErrors({});
    setEditing(true);
  };

  const handleChange = (field) => (e) => setValues((v) => ({ ...v, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const next = {};
    if (!values.full_name.trim()) next.full_name = 'Required';
    if (!values.email.trim() || !/^\S+@\S+\.\S+$/.test(values.email)) next.email = 'Enter a valid email';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const payload = { ...values };
    Object.keys(payload).forEach((key) => { if (payload[key] === '') payload[key] = null; });
    await onSave(payload);
    setEditing(false);
  };

  if (!editing) {
    return (
      <div className="card">
        <div className="card-header">
          <h3>Personal information</h3>
          <button className="btn btn-secondary btn-sm" onClick={startEdit}><Pencil size={13} /> Edit</button>
        </div>
        <div className="card-body">
          <div className="section-grid cols-2">
            <dl className="kv-list">
              <Row label="Full name" value={employee.full_name} />
              <Row label="Email" value={employee.email} />
              <Row label="Phone" value={employee.phone} />
              <Row label="Date of birth" value={personalInfo?.dob} />
              <Row label="Gender" value={personalInfo?.gender} />
            </dl>
            <dl className="kv-list">
              <Row label="Address line 1" value={personalInfo?.address_line1} />
              <Row label="Address line 2" value={personalInfo?.address_line2} />
              <Row label="City" value={personalInfo?.city} />
              <Row label="State" value={personalInfo?.state} />
              <Row label="Country" value={personalInfo?.country} />
              <Row label="Postal code" value={personalInfo?.postal_code} />
            </dl>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <div className="card-header">
        <h3>Personal information</h3>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setEditing(false)}><X size={14} /></button>
      </div>
      <div className="card-body">
        <div className="form-grid">
          <Field label="Full name" error={errors.full_name} htmlFor="full_name">
            <Input id="full_name" value={values.full_name} onChange={handleChange('full_name')} error={errors.full_name} />
          </Field>
          <Field label="Email" error={errors.email} htmlFor="email">
            <Input id="email" type="email" value={values.email} onChange={handleChange('email')} error={errors.email} />
          </Field>
          <Field label="Phone" htmlFor="phone">
            <Input id="phone" value={values.phone} onChange={handleChange('phone')} />
          </Field>
          <Field label="Date of birth" htmlFor="dob">
            <Input id="dob" type="date" value={values.dob} onChange={handleChange('dob')} />
          </Field>
          <Field label="Gender" htmlFor="gender">
            <Select id="gender" value={values.gender} onChange={handleChange('gender')}>
              {GENDER_OPTIONS.map((opt) => <option key={opt} value={opt}>{opt || 'Select…'}</option>)}
            </Select>
          </Field>
          <Field label="Address line 1" htmlFor="address_line1">
            <Input id="address_line1" value={values.address_line1} onChange={handleChange('address_line1')} />
          </Field>
          <Field label="Address line 2" htmlFor="address_line2">
            <Input id="address_line2" value={values.address_line2} onChange={handleChange('address_line2')} />
          </Field>
          <Field label="City" htmlFor="city">
            <Input id="city" value={values.city} onChange={handleChange('city')} />
          </Field>
          <Field label="State" htmlFor="state">
            <Input id="state" value={values.state} onChange={handleChange('state')} />
          </Field>
          <Field label="Country" htmlFor="country">
            <Input id="country" value={values.country} onChange={handleChange('country')} />
          </Field>
          <Field label="Postal code" htmlFor="postal_code">
            <Input id="postal_code" value={values.postal_code} onChange={handleChange('postal_code')} />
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
