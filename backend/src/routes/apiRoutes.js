const express = require('express');
const router = express.Router();
const companyController = require('../controllers/companyController');

router.post('/search', companyController.search);
router.get('/regions', companyController.getRegions);

module.exports = router;
