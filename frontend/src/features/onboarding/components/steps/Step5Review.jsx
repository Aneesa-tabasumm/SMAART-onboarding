import { Pencil } from 'lucide-react';
import { Badge } from '../../../../components/ui/Badge';

function Section({ title, stepNumber, onEdit, children }) {
  return (
    <div className="card card-padded" style={{ marginBottom: 'var(--space-4)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-3)' }}>
        <h4>{title}</h4>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => onEdit(stepNumber)}>
          <Pencil size={12} /> Edit
        </button>
      </div>
      <dl className="kv-list">{children}</dl>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="kv-row">
      <dt>{label}</dt>
      <dd>{value || '—'}</dd>
    </div>
  );
}

/**
 * Step 5 — Review & submit. Read-only summary of every step, with "Edit"
 * links that jump the stepper back to the relevant step (edit-previous-step).
 */
export function Step5Review({ draft, onEditStep, onSubmit, onBack, saving }) {
  const { employee, personalInfo, professionalInfo, documents = [], onboardingStatus } = draft;
  const role = employee.intended_role_name;

  if (onboardingStatus?.is_submitted) {
    return (
      <div className="card card-padded" style={{ textAlign: 'center' }}>
        <h3 style={{ marginBottom: 'var(--space-2)' }}>🎉 Onboarding complete</h3>
        <p style={{ color: 'var(--color-ink-muted)', marginBottom: 'var(--space-4)' }}>
          {employee.full_name} ({employee.employee_code}) has been added as an active employee.
        </p>
        <a className="btn btn-primary" href={`/employees/${employee.id}`}>View profile</a>
      </div>
    );
  }

  return (
    <div>
      <h3 style={{ marginBottom: 'var(--space-4)' }}>Review &amp; submit</h3>

      <Section title="Personal information" stepNumber={1} onEdit={onEditStep}>
        <Row label="Full name" value={employee.full_name} />
        <Row label="Email" value={employee.email} />
        <Row label="Phone" value={employee.phone} />
        <Row label="Date of birth" value={personalInfo?.dob} />
        <Row label="Gender" value={personalInfo?.gender} />
        <Row
          label="Address"
          value={[personalInfo?.address_line1, personalInfo?.city, personalInfo?.state, personalInfo?.country]
            .filter(Boolean).join(', ')}
        />
      </Section>

      <Section title="Professional information" stepNumber={2} onEdit={onEditStep}>
        <Row label="Employee ID" value={employee.employee_code} />
        <Row label="Department" value={professionalInfo?.department_name} />
        <Row label="Designation" value={professionalInfo?.designation} />
        <Row label="Reporting manager" value={professionalInfo?.reporting_manager_name} />
        <Row label="Joining date" value={professionalInfo?.joining_date} />
        <Row label="Employment type" value={professionalInfo?.employment_type?.replace('_', ' ')} />
      </Section>

      <Section title="Documents" stepNumber={3} onEdit={onEditStep}>
        {documents.length === 0 ? (
          <Row label="Uploaded" value="None" />
        ) : (
          documents.map((doc) => (
            <Row key={doc.id} label={doc.document_type.replace('_', ' ')} value={doc.file_name} />
          ))
        )}
      </Section>

      <Section title="Role assignment" stepNumber={4} onEdit={onEditStep}>
        <Row label="Assigned role" value={role ? <Badge tone="info">{role}</Badge> : '—'} />
      </Section>

      <div className="form-actions split">
        <button type="button" className="btn btn-secondary" onClick={onBack}>Back</button>
        <button type="button" className="btn btn-primary" onClick={onSubmit} disabled={saving}>
          {saving ? 'Submitting…' : 'Submit & activate employee'}
        </button>
      </div>
    </div>
  );
}
