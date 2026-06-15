const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');

const config = require('./config/env');
const { errorHandler, notFoundHandler } = require('./middlewares/errorHandler');

const onboardingRoutes = require('./modules/onboarding/onboarding.routes');
const employeesRoutes = require('./modules/employees/employees.routes');
const documentsRoutes = require('./modules/documents/documents.routes');
const departmentsRoutes = require('./modules/departments/departments.routes');
const rolesRoutes = require('./modules/roles/roles.routes');

const app = express();

app.use(cors({ origin: config.corsOrigin }));
app.use(express.json());
app.use(morgan(config.nodeEnv === 'development' ? 'dev' : 'combined'));

// Static serving for uploaded files (local storage). Swap/remove when migrating to S3.
app.use('/uploads', express.static(path.resolve(config.upload.dir)));

app.get('/api/health', (req, res) => res.json({ success: true, status: 'ok' }));

// AUTH_MIDDLEWARE_HERE — apply globally once login exists, e.g. app.use('/api', authMiddleware)
app.use('/api/onboarding', onboardingRoutes);
app.use('/api/employees', employeesRoutes);
app.use('/api/departments', departmentsRoutes);
app.use('/api/roles', rolesRoutes);

// documents.routes defines its own full paths (/employees/:employeeId/documents, /documents/:id/...)
app.use('/api', documentsRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
