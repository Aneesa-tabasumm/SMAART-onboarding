import { useNavigate, useParams } from 'react-router-dom';
import { Stepper } from '../../../components/ui/Stepper';
import { LoadingState, EmptyState } from '../../../components/ui/EmptyState';
import { useOnboardingDraft, WIZARD_STEPS } from '../hooks/useOnboardingDraft';
import { Step1Personal } from '../components/steps/Step1Personal';
import { Step2Professional } from '../components/steps/Step2Professional';
import { Step3Documents } from '../components/steps/Step3Documents';
import { Step4Roles } from '../components/steps/Step4Roles';
import { Step5Review } from '../components/steps/Step5Review';

/**
 * 5-step onboarding wizard. Route: /onboarding/new (create) or
 * /onboarding/:employeeId (resume / edit-previous-step).
 *
 * Each step persists to the backend immediately on "Save & continue", so
 * closing the tab mid-way always leaves a resumable draft.
 */
export function OnboardingWizardPage() {
  const { employeeId } = useParams();
  const navigate = useNavigate();
  const isNew = !employeeId || employeeId === 'new';

  const {
    draft,
    currentStep,
    setCurrentStep,
    completedSteps,
    loading,
    saving,
    error,
    createDraft,
    saveStep,
    submitDraft,
    refresh,
  } = useOnboardingDraft(isNew ? null : employeeId);

  const goNext = () => setCurrentStep((s) => Math.min(s + 1, 5));
  const goBack = () => setCurrentStep((s) => Math.max(s - 1, 1));

  const handleCreateStep1 = async (payload) => {
    const newId = await createDraft(payload);
    navigate(`/onboarding/${newId}`, { replace: true });
  };

  const handleSaveStep = async (stepNumber, payload) => {
    await saveStep(stepNumber, payload);
    goNext();
  };

  const handleStep3Continue = async () => {
    await refresh();
    setCurrentStep(4);
  };

  const handleSubmit = async () => {
    await submitDraft();
  };

  if (isNew) {
    return (
      <WizardShell title="New employee" currentStep={1} completedSteps={[]} onStepClick={() => {}} error={error}>
        <Step1Personal draft={null} onCreate={handleCreateStep1} saving={saving} />
      </WizardShell>
    );
  }

  if (loading) return <LoadingState label="Loading onboarding draft…" />;

  if (!draft) {
    return (
      <EmptyState
        title="Draft not found"
        description="This onboarding draft doesn't exist or has been removed."
        action={<button className="btn btn-primary" onClick={() => navigate('/onboarding/new')}>Start new onboarding</button>}
      />
    );
  }

  return (
    <WizardShell
      title={draft.employee.full_name}
      subtitle={draft.employee.employee_code}
      currentStep={currentStep}
      completedSteps={completedSteps}
      onStepClick={setCurrentStep}
      error={error}
    >
      {currentStep === 1 && <Step1Personal draft={draft} onSave={handleSaveStep} saving={saving} />}
      {currentStep === 2 && <Step2Professional draft={draft} onSave={handleSaveStep} saving={saving} />}
      {currentStep === 3 && (
        <Step3Documents draft={draft} onContinue={handleStep3Continue} onBack={goBack} saving={saving} />
      )}
      {currentStep === 4 && <Step4Roles draft={draft} onSave={handleSaveStep} onBack={goBack} saving={saving} />}
      {currentStep === 5 && (
        <Step5Review draft={draft} onEditStep={setCurrentStep} onSubmit={handleSubmit} onBack={goBack} saving={saving} />
      )}
    </WizardShell>
  );
}

function WizardShell({ title, subtitle, currentStep, completedSteps, onStepClick, error, children }) {
  return (
    <div>
      <div className="page-header">
        <div>
          <span className="eyebrow">Onboarding wizard</span>
          <h1>{title}</h1>
          {subtitle && <p className="employee-code">{subtitle}</p>}
        </div>
      </div>

      {error && <p className="field-error" style={{ marginBottom: 'var(--space-4)' }}>{error}</p>}

      <div className="wizard-layout">
        <Stepper steps={WIZARD_STEPS} currentStep={currentStep} completedSteps={completedSteps} onStepClick={onStepClick} />
        <div className="card card-padded">{children}</div>
      </div>
    </div>
  );
}
