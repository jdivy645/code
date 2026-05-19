const express = require('express');
const router = express.Router();
const { postMessage } = require('../controllers/chatbotController');
const { chatbotLimiter } = require('../middleware/rateLimiter');

router.post('/message', chatbotLimiter, postMessage);

module.exports = router;
