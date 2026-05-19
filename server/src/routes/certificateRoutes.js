const express = require('express');
const {
  generateCertificate,
  downloadCertificate,
  verifyCertificate,
  listMyCertificates,
} = require('../controllers/certificateController');
const { submissionLimiter } = require('../middleware/rateLimiter');

const router = express.Router();

// Generating a cert writes to the DB — gate it with the submission limiter so
// the endpoint can't be sprayed by a script.
router.post('/generate', submissionLimiter, generateCertificate);
router.get('/download/:certificateId', downloadCertificate);
router.get('/verify/:certificateId', verifyCertificate);
router.get('/participant/:participantCode', listMyCertificates);

module.exports = router;
