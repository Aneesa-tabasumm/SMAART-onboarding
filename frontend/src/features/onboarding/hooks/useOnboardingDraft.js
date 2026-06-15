import { useCallback, useEffect, useState } from 'react';
import { onboardingApi } from '../api/onboardingApi';

export const WIZARD_STEPS = [
  { number: 1, title: 'Personal', description: 'Name, contact & address' },
  { number: 2, title: 'Professional', description: 'Role, department & manager' },
  { number: 3, title: 'Documents', description: 'Photo, ID & paperwork' },
  { number: 4, title: 'Role assignment', description: 'Employee, Manager, HR or Admin' },
  { number: 5, title: 'Review & submit', description: 'Confirm everything looks right' },
];

function completedStepsFromStatus(status) {
  if (!status) return [];
  return [1, 2, 3, 4, 5].filter((n) => status[`step${n}_completed`]);
}

/**
 * Owns the wizard's state: the in-progress employee draft, current step,
 * and which steps are complete. Supports save-draft/resume/edit-previous-step
 * by always re-deriving step/completion state from onboarding_status.
 */
export function useOnboardingDraft(employeeId) {
  const [draft, setDraft] = useState(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(!!employeeId);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const applyDraft = (data) => {
    setDraft(data);
    const status = data.onboardingStatus;
    setCurrentStep(status ? Math.min(status.current_step, 5) : 1);
  };

  const load = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      const res = await onboardingApi.getDraft(id);
      applyDraft(res.data);
    } catch (err) {
      setError('Could not load this onboarding draft.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (employeeId) load(employeeId);
  }, [employeeId, load]);

  // Step 1 (new draft): creates the employee record and personal info.
  const createDraft = useCallback(async (personalInfo) => {
    setSaving(true);
    setError(null);
    try {
      const res = await onboardingApi.createDraft(personalInfo);
      applyDraft(res.data);
      return res.data.employee.id;
    } catch (err) {
      setError(err.response?.data?.error?.message || 'Could not save personal info.');
      throw err;
    } finally {
      setSaving(false);
    }
  }, []);

  const saveStep = useCallback(
    async (stepNumber, payload) => {
      if (!draft) return;
      const id = draft.employee.id;
      setSaving(true);
      setError(null);
      try {
        let res;
        if (stepNumber === 1) res = await onboardingApi.updateStep1(id, payload);
        else if (stepNumber === 2) res = await onboardingApi.updateStep2(id, payload);
        else if (stepNumber === 4) res = await onboardingApi.updateStep4(id, payload.intended_role_id);
        else throw new Error(`Step ${stepNumber} is not saved via saveStep`);
        applyDraft(res.data);
      } catch (err) {
        setError(err.response?.data?.error?.message || 'Could not save this step.');
        throw err;
      } finally {
        setSaving(false);
      }
    },
    [draft]
  );

  const submitDraft = useCallback(async () => {
    if (!draft) return;
    setSaving(true);
    setError(null);
    try {
      const res = await onboardingApi.submit(draft.employee.id);
      applyDraft(res.data);
      return res.data;
    } catch (err) {
      setError(err.response?.data?.error?.message || 'Could not submit onboarding.');
      throw err;
    } finally {
      setSaving(false);
    }
  }, [draft]);

  const refresh = useCallback(() => {
    if (draft) load(draft.employee.id);
  }, [draft, load]);

  return {
    draft,
    currentStep,
    setCurrentStep,
    completedSteps: completedStepsFromStatus(draft?.onboardingStatus),
    loading,
    saving,
    error,
    createDraft,
    saveStep,
    submitDraft,
    refresh,
  };
}
