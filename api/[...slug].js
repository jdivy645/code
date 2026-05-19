// Vercel serverless catch-all for the Express API.
// Any request to /api/* is forwarded to the Express app in server/src/app.js.
const app = require('../server/src/app');
const connectDB = require('../server/src/config/db');

const MONGODB_URI = process.env.MONGODB_URI;

async function ensureDb() {
  if (!MONGODB_URI) return;
  try {
    await connectDB(MONGODB_URI);
  } catch (err) {
    // Already logged inside connectDB; let route handlers respond with 503.
  }
}

module.exports = async (req, res) => {
  await ensureDb();
  return app(req, res);
};
