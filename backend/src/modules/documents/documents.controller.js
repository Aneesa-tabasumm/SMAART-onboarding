const path = require('path');
const config = require('../../config/env');
const documentsModel = require('./documents.model');
const onboardingModel = require('../onboarding/onboarding.model');
const storage = require('../../storage/storageProvider');
const { success, created, error } = require('../../utils/apiResponse');

// POST /api/employees/:employeeId/documents  (multipart/form-data, field "file")
async function upload(req, res, next) {
  try {
    if (!req.file) return error(res, 400, 'No file uploaded.');

    const { document_type } = req.body;
    if (!documentsModel.ALLOWED_TYPES.includes(document_type)) {
      return error(res, 400, `document_type must be one of: ${documentsModel.ALLOWED_TYPES.join(', ')}`);
    }

    const employeeId = req.params.employeeId;
    // Path stored relative to upload root, e.g. "12/169999-resume.pdf"
    const relativePath = path.join(String(employeeId), req.file.filename);

    const id = await documentsModel.create({
      employee_id: employeeId,
      document_type,
      file_name: req.file.originalname,
      file_path: relativePath,
      mime_type: req.file.mimetype,
      file_size_bytes: req.file.size,
      uploaded_by: req.body.uploaded_by || null, // AUTH_MIDDLEWARE_HERE — replace with req.user.id
    });

    // Step 3 of the wizard = documents; mark complete on first successful upload for this employee.
    await onboardingModel.markStepCompleted(employeeId, 3).catch(() => {});

    const document = await documentsModel.findById(id);
    return created(res, { ...document, url: storage.getUrl(document.file_path) });
  } catch (err) {
    next(err);
  }
}

// GET /api/employees/:employeeId/documents
async function list(req, res, next) {
  try {
    const docs = await documentsModel.findByEmployee(req.params.employeeId);
    return success(res, docs.map((d) => ({ ...d, url: storage.getUrl(d.file_path) })));
  } catch (err) {
    next(err);
  }
}

// GET /api/documents/:id/file — streams the file for preview/download
async function getFile(req, res, next) {
  try {
    const doc = await documentsModel.findById(req.params.id);
    if (!doc) return error(res, 404, 'Document not found.');

    const absolutePath = path.resolve(config.upload.dir, doc.file_path);
    return res.sendFile(absolutePath, {
      headers: { 'Content-Type': doc.mime_type, 'Content-Disposition': `inline; filename="${doc.file_name}"` },
    });
  } catch (err) {
    next(err);
  }
}

// DELETE /api/documents/:id
async function remove(req, res, next) {
  try {
    const doc = await documentsModel.findById(req.params.id);
    if (!doc) return error(res, 404, 'Document not found.');

    await documentsModel.softDelete(doc.id);
    await storage.remove(doc.file_path).catch(() => {});

    return success(res, { id: doc.id, deleted: true });
  } catch (err) {
    next(err);
  }
}

module.exports = { upload, list, getFile, remove };
