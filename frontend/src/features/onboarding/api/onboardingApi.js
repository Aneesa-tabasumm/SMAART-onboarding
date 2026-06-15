import apiClient from '../../../services/apiClient';

export const onboardingApi = {
  listDrafts: () => apiClient.get('/onboarding').then((r) => r.data),

  createDraft: (personalInfo) => apiClient.post('/onboarding', personalInfo).then((r) => r.data),

  getDraft: (employeeId) => apiClient.get(`/onboarding/${employeeId}`).then((r) => r.data),

  updateStep1: (employeeId, personalInfo) =>
    apiClient.put(`/onboarding/${employeeId}/step1`, personalInfo).then((r) => r.data),

  updateStep2: (employeeId, professionalInfo) =>
    apiClient.put(`/onboarding/${employeeId}/step2`, professionalInfo).then((r) => r.data),

  updateStep4: (employeeId, intendedRoleId) =>
    apiClient.put(`/onboarding/${employeeId}/step4`, { intended_role_id: intendedRoleId }).then((r) => r.data),

  submit: (employeeId) => apiClient.post(`/onboarding/${employeeId}/submit`).then((r) => r.data),
};
