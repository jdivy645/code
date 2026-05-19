const express = require('express');
const router = express.Router();
const { createCalculation } = require('../controllers/calculationController');
const { submissionLimiter } = require('../middleware/rateLimiter');

router.post('/', submissionLimiter, createCalculation);

module.exports = router;
