const express = require('express');
const upload = require('../../middlewares/upload.middleware');
const controller = require('./documents.controller');

const router = express.Router();

// Mounted in two places (see app.js):
//   /api/employees/:employeeId/documents  -> upload/list (employeeId present)
//   /api/documents                         -> file/:id, delete (no employeeId)

// AUTH_MIDDLEWARE_HERE — Step 3 of onboarding wizard: document upload
router.post('/employees/:employeeId/documents', upload.single('file'), controller.upload);
router.get('/employees/:employeeId/documents', controller.list);

// AUTH_MIDDLEWARE_HERE — preview/download/delete a specific document
router.get('/documents/:id/file', controller.getFile);
router.delete('/documents/:id', controller.remove);

module.exports = router;
