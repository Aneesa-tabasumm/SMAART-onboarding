import apiClient from '../../../services/apiClient';

export const employeeApi = {
  list: (params) => apiClient.get('/employees', { params }).then((r) => r.data),

  getProfile: (id) => apiClient.get(`/employees/${id}`).then((r) => r.data),

  updatePersonalInfo: (id, payload) =>
    apiClient.put(`/employees/${id}/personal-info`, payload).then((r) => r.data),

  updateProfessionalInfo: (id, payload) =>
    apiClient.put(`/employees/${id}/professional-info`, payload).then((r) => r.data),

  updateRole: (id, intendedRoleId) =>
    apiClient.put(`/employees/${id}/role`, { intended_role_id: intendedRoleId }).then((r) => r.data),
};

export const documentsApi = {
  list: (employeeId) => apiClient.get(`/employees/${employeeId}/documents`).then((r) => r.data),

  upload: (employeeId, file, documentType, onProgress) => {
    const form = new FormData();
    form.append('file', file);
    form.append('document_type', documentType);
    return apiClient
      .post(`/employees/${employeeId}/documents`, form, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: onProgress,
      })
      .then((r) => r.data);
  },

  remove: (documentId) => apiClient.delete(`/documents/${documentId}`).then((r) => r.data),

  fileUrl: (documentId) => `${apiClient.defaults.baseURL}/documents/${documentId}/file`,
};

export const departmentsApi = {
  list: () => apiClient.get('/departments').then((r) => r.data),
};

export const rolesApi = {
  list: () => apiClient.get('/roles').then((r) => r.data),
};
