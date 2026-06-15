const express = require('express');
const { success } = require('../../utils/apiResponse');
const rolesModel = require('./roles.model');

const router = express.Router();

// AUTH_MIDDLEWARE_HERE
router.get('/', async (req, res, next) => {
  try {
    const roles = await rolesModel.findAll();
    return success(res, roles);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
