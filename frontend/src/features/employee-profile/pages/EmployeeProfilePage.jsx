import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { employeeApi } from '../api/employeeApi';
import { StatusBadge } from '../../../components/ui/Badge';
import { EmptyState, LoadingState } from '../../../components/ui/EmptyState';
import { Toast } from '../../../components/ui/Toast';
import { PersonalInfoSection } from '../components/PersonalInfoSection';
import { ProfessionalInfoSection } from '../components/ProfessionalInfoSection';
import { DocumentsSection } from '../components/DocumentsSection';
import { RolesPermissionsSection } from '../components/RolesPermissionsSection';

export function EmployeeProfilePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    setLoading(true);
    employeeApi
      .getProfile(id)
      .then((res) => setProfile(res.data))
      .catch(() => setError('Could not load this employee.'))
      .finally(() => setLoading(false));
  }, [id]);

  const withSaving = async (fn) => {
    setSaving(true);
    try {
      const res = await fn();
      setProfile(res.data);
      setToast({ message: 'Saved successfully', tone: 'success' });
    } catch (err) {
      setToast({ message: err.response?.data?.error?.message || 'Save failed', tone: 'error' });
      throw err;
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingState label="Loading employee…" />;

  if (error || !profile) {
    return (
      <EmptyState
        title="Employee not found"
        description={error || "This employee doesn't exist or has been removed."}
        action={<button className="btn btn-primary" onClick={() => navigate('/onboarding')}>Back to onboarding</button>}
      />
    );
  }

  const { employee } = profile;
  const initials = employee.full_name.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase();
  const photoDoc = profile.documents.find((d) => d.document_type === 'photo');

  return (
    <div>
      <button className="btn btn-ghost btn-sm" onClick={() => navigate('/onboarding')} style={{ marginBottom: 'var(--space-3)' }}>
        <ArrowLeft size={14} /> Back to onboarding
      </button>

      <div className="profile-header">
        <div className="profile-avatar">
          {photoDoc ? <img src={photoDoc.url} alt={employee.full_name} /> : initials}
        </div>
        <div className="profile-meta">
          <h1>{employee.full_name}</h1>
          <div className="profile-meta-row">
            <span className="employee-code">{employee.employee_code}</span>
            <StatusBadge status={employee.status} />
            {profile.professionalInfo?.designation && <span>· {profile.professionalInfo.designation}</span>}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
        <section id="personal">
          <PersonalInfoSection profile={profile} saving={saving} onSave={(payload) => withSaving(() => employeeApi.updatePersonalInfo(id, payload))} />
        </section>

        <section id="professional">
          <ProfessionalInfoSection profile={profile} saving={saving} onSave={(payload) => withSaving(() => employeeApi.updateProfessionalInfo(id, payload))} />
        </section>

        <section id="documents">
          <DocumentsSection profile={profile} onChange={(docs) => setProfile((p) => ({ ...p, documents: docs }))} />
        </section>

        <section id="roles">
          <RolesPermissionsSection profile={profile} saving={saving} onSave={(roleId) => withSaving(() => employeeApi.updateRole(id, roleId))} />
        </section>
      </div>

      <Toast message={toast?.message} tone={toast?.tone} onDismiss={() => setToast(null)} />
    </div>
  );
}
