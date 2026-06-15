import { useState } from 'react';
import { Field, Input, Select } from '../../../../components/ui/Field';

const GENDER_OPTIONS = ['', 'Female', 'Male', 'Non-binary', 'Prefer not to say'];

function buildInitialState(personalInfo, employee) {
  return {
    full_name: employee?.full_name || '',
    email: employee?.email || '',
    phone: employee?.phone || '',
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

const REQUIRED_FIELDS = ['full_name', 'email'];

/**
 * Step 1 — Personal info. On a brand-new draft this also creates the employee
 * record (so an employee_code exists before Step 2). On edit, it updates
 * the existing employee + employee_personal_info rows.
 */
export function Step1Personal({ draft, onCreate, onSave, saving }) {
  const [values, setValues] = useState(() => buildInitialState(draft?.personalInfo, draft?.employee));
  const [errors, setErrors] = useState({});

  const handleChange = (field) => (e) => setValues((v) => ({ ...v, [field]: e.target.value }));

  const validate = () => {
    const next = {};
    REQUIRED_FIELDS.forEach((field) => {
      if (!values[field]?.trim()) next[field] = 'Required';
    });
    if (values.email && !/^\S+@\S+\.\S+$/.test(values.email)) next.email = 'Enter a valid email';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = { ...values };
    Object.keys(payload).forEach((key) => {
      if (payload[key] === '') delete payload[key];
    });

    if (draft) await onSave(1, payload);
    else await onCreate(payload);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3 style={{ marginBottom: 'var(--space-4)' }}>Personal information</h3>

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
            {GENDER_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>{opt || 'Select…'}</option>
            ))}
          </Select>
        </Field>
      </div>

      <h4 style={{ margin: 'var(--space-5) 0 var(--space-3)' }}>Address</h4>
      <div className="form-grid">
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
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? 'Saving…' : 'Save & continue'}
        </button>
      </div>
    </form>
  );
}
