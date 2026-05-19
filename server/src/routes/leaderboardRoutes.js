const express = require('express');
const router = express.Router();
const { getLeaderboard, getMyRank } = require('../controllers/leaderboardController');

router.get('/', getLeaderboard);
router.get('/me/:participantCode', getMyRank);

module.exports = router;
