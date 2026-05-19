const express = require('express');
const router = express.Router();
const { getSummary, getCharts, getRecent } = require('../controllers/dashboardController');

router.get('/summary', getSummary);
router.get('/charts', getCharts);
router.get('/recent', getRecent);

module.exports = router;
