const express = require('express');
const { success } = require('../../utils/apiResponse');
const departmentsModel = require('./departments.model');

const router = express.Router();

// AUTH_MIDDLEWARE_HERE
router.get('/', async (req, res, next) => {
  try {
    const departments = await departmentsModel.findAll();
    return success(res, departments);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
