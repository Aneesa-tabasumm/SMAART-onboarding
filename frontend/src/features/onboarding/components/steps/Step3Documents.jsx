import { useEffect, useState } from 'react';
import { FileDropzone } from '../../../../components/ui/FileDropzone';
import { documentsApi } from '../../../employee-profile/api/employeeApi';

const DOCUMENT_SLOTS = [
  { type: 'photo', label: 'Photo', hint: 'JPG or PNG', accept: 'image/jpeg,image/png' },
  { type: 'id_proof', label: 'ID proof', hint: 'PDF, JPG or PNG', accept: 'image/jpeg,image/png,application/pdf' },
  { type: 'resume', label: 'Resume', hint: 'PDF or Word doc', accept: '.pdf,.doc,.docx' },
  { type: 'offer_letter', label: 'Offer letter', hint: 'PDF or Word doc', accept: '.pdf,.doc,.docx' },
  { type: 'certificate', label: 'Certificates', hint: 'PDF, JPG or PNG — upload one at a time', accept: 'image/jpeg,image/png,application/pdf' },
];

/**
 * Step 3 — Documents. Each upload hits the backend immediately (multipart),
 * which validates type/size server-side and marks step 3 complete.
 * "Certificates" allows multiple files; everything else is a single slot.
 */
export function Step3Documents({ draft, onContinue, onBack, saving }) {
  const employeeId = draft?.employee?.id;
  const [documents, setDocuments] = useState(draft?.documents || []);
  const [uploadingType, setUploadingType] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (employeeId) {
      documentsApi.list(employeeId).then((res) => setDocuments(res.data)).catch(() => {});
    }
  }, [employeeId]);

  const handleUpload = async (documentType, file) => {
    setError(null);
    setUploadingType(documentType);
    try {
      const res = await documentsApi.upload(employeeId, file, documentType);
      setDocuments((docs) => [res.data, ...docs]);
    } catch (err) {
      setError(err.response?.data?.error?.message || 'Upload failed. Check the file type and size.');
    } finally {
      setUploadingType(null);
    }
  };

  const handleRemove = async (documentId) => {
    await documentsApi.remove(documentId);
    setDocuments((docs) => docs.filter((d) => d.id !== documentId));
  };

  const hasAnyDocument = documents.length > 0;

  return (
    <div>
      <h3 style={{ marginBottom: 'var(--space-2)' }}>Documents</h3>
      <p style={{ color: 'var(--color-ink-muted)', marginBottom: 'var(--space-4)' }}>
        Upload at least one document to continue. You can add the rest later from the employee's profile.
      </p>

      {error && <p className="field-error" style={{ marginBottom: 'var(--space-3)' }}>{error}</p>}

      <div className="section-grid cols-2">
        {DOCUMENT_SLOTS.map((slot) => {
          if (slot.type === 'certificate') {
            const certs = documents.filter((d) => d.document_type === 'certificate');
            return (
              <div key={slot.type}>
                <FileDropzone
                  label={slot.label}
                  hint={slot.hint}
                  accept={slot.accept}
                  onUpload={(file) => handleUpload(slot.type, file)}
                  uploading={uploadingType === slot.type}
                />
                {certs.map((doc) => (
                  <FileDropzone key={doc.id} label="" existingFile={doc} onRemove={handleRemove} />
                ))}
              </div>
            );
          }

          const existing = documents.find((d) => d.document_type === slot.type);
          return (
            <FileDropzone
              key={slot.type}
              label={slot.label}
              hint={slot.hint}
              accept={slot.accept}
              existingFile={existing}
              onUpload={(file) => handleUpload(slot.type, file)}
              onRemove={handleRemove}
              uploading={uploadingType === slot.type}
            />
          );
        })}
      </div>

      <div className="form-actions split">
        <button type="button" className="btn btn-secondary" onClick={onBack}>Back</button>
        <button type="button" className="btn btn-primary" onClick={onContinue} disabled={!hasAnyDocument || saving}>
          Continue
        </button>
      </div>
    </div>
  );
}
