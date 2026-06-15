import { useRef, useState } from 'react';
import { FileText, Image as ImageIcon, Trash2, UploadCloud } from 'lucide-react';

function formatBytes(bytes) {
  if (!bytes) return '0 KB';
  const kb = bytes / 1024;
  return kb < 1024 ? `${kb.toFixed(1)} KB` : `${(kb / 1024).toFixed(1)} MB`;
}

/**
 * Reusable upload control for a single document slot (photo, ID proof, resume, etc.).
 * Shows the existing file (if any) with a preview/remove action, or a dropzone to upload.
 */
export function FileDropzone({ label, hint, accept, existingFile, onUpload, onRemove, uploading }) {
  const inputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);

  const handleFiles = (files) => {
    if (files && files[0]) onUpload(files[0]);
  };

  if (existingFile) {
    const isImage = existingFile.mime_type?.startsWith('image/');
    return (
      <div className="field">
        <label>{label}</label>
        <div className="doc-row">
          <div className="doc-row-icon">{isImage ? <ImageIcon size={16} /> : <FileText size={16} />}</div>
          <div className="doc-row-meta">
            <div className="doc-row-name">{existingFile.file_name}</div>
            <div className="doc-row-size">{formatBytes(existingFile.file_size_bytes)}</div>
          </div>
          <a className="btn btn-ghost btn-sm" href={existingFile.url} target="_blank" rel="noreferrer">
            Preview
          </a>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => onRemove(existingFile.id)} aria-label={`Remove ${label}`}>
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="field">
      <label>{label}</label>
      <div
        className={`dropzone ${dragOver ? 'dragover' : ''}`}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFiles(e.dataTransfer.files); }}
        role="button"
        tabIndex={0}
      >
        <UploadCloud size={20} style={{ marginBottom: 4 }} />
        <div className="dropzone-title">{uploading ? 'Uploading…' : 'Click or drag a file here'}</div>
        {hint && <div>{hint}</div>}
        <input ref={inputRef} type="file" accept={accept} onChange={(e) => handleFiles(e.target.files)} />
      </div>
    </div>
  );
}
