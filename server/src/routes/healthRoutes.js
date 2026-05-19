const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();

// readyState: 0 = disconnected, 1 = connected, 2 = connecting, 3 = disconnecting
const READY_STATE_LABEL = {
  0: 'disconnected',
  1: 'connected',
  2: 'connecting',
  3: 'disconnecting',
};

router.get('/', (req, res) => {
  const state = mongoose.connection.readyState;
  const database = READY_STATE_LABEL[state] || 'unknown';
  const ok = state === 1;

  res.status(ok ? 200 : 503).json({
    ok,
    status: ok ? 'ok' : 'degraded',
    message: 'Carbon calculator API is running',
    database,
    hasMongoUri: Boolean(process.env.MONGODB_URI),
  });
});

module.exports = router;
