// Vercel serverless catch-all for the Express API.
// Any request to /api/* is forwarded to the Express app in server/src/app.js.
const app = require('../server/src/app');
const connectDB = require('../server/src/config/db');

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  // Logged once per cold start so it's easy to spot in Vercel function logs.
  console.error('[api] MONGODB_URI is not set. Add it in Vercel → Settings → Environment Variables, then redeploy.');
}

async function ensureDb() {
  if (!MONGODB_URI) return;
  try {
    await connectDB(MONGODB_URI);
  } catch (err) {
    // Already logged inside connectDB; route handlers will respond with 503.
  }
}

module.exports = async (req, res) => {
  await ensureDb();
  return app(req, res);
};
