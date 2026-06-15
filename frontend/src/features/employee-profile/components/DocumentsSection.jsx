import { useState } from 'react';
import { FileDropzone } from '../../../components/ui/FileDropzone';
import { documentsApi } from '../api/employeeApi';

const DOCUMENT_SLOTS = [
  { type: 'photo', label: 'Photo', hint: 'JPG or PNG', accept: 'image/jpeg,image/png' },
  { type: 'id_proof', label: 'ID proof', hint: 'PDF, JPG or PNG', accept: 'image/jpeg,image/png,application/pdf' },
  { type: 'resume', label: 'Resume', hint: 'PDF or Word doc', accept: '.pdf,.doc,.docx' },
  { type: 'offer_letter', label: 'Offer letter', hint: 'PDF or Word doc', accept: '.pdf,.doc,.docx' },
];

/**
 * Documents section — same per-type dropzones as the wizard's Step 3,
 * plus a freeform area for additional certificates.
 */
export function DocumentsSection({ profile, onChange }) {
  const employeeId = profile.employee.id;
  const [documents, setDocuments] = useState(profile.documents || []);
  const [uploadingType, setUploadingType] = useState(null);
  const [error, setError] = useState(null);

  const handleUpload = async (documentType, file) => {
    setError(null);
    setUploadingType(documentType);
    try {
      const res = await documentsApi.upload(employeeId, file, documentType);
      const next = [res.data, ...documents];
      setDocuments(next);
      onChange?.(next);
    } catch (err) {
      setError(err.response?.data?.error?.message || 'Upload failed. Check the file type and size.');
    } finally {
      setUploadingType(null);
    }
  };

  const handleRemove = async (documentId) => {
    await documentsApi.remove(documentId);
    const next = documents.filter((d) => d.id !== documentId);
    setDocuments(next);
    onChange?.(next);
  };

  const certs = documents.filter((d) => d.document_type === 'certificate');

  return (
    <div className="card">
      <div className="card-header">
        <h3>Documents</h3>
      </div>
      <div className="card-body">
        {error && <p className="field-error" style={{ marginBottom: 'var(--space-3)' }}>{error}</p>}

        <div className="section-grid cols-2">
          {DOCUMENT_SLOTS.map((slot) => {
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

          <div>
            <FileDropzone
              label="Certificates"
              hint="PDF, JPG or PNG — add as many as needed"
              accept="image/jpeg,image/png,application/pdf"
              onUpload={(file) => handleUpload('certificate', file)}
              uploading={uploadingType === 'certificate'}
            />
            {certs.map((doc) => (
              <FileDropzone key={doc.id} label="" existingFile={doc} onRemove={handleRemove} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
