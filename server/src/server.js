require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('[server] FATAL: MONGODB_URI is not set.');
  console.error('[server] Local dev:  create server/.env with MONGODB_URI=mongodb+srv://...');
  console.error('[server] Production: set MONGODB_URI in your hosting platform (e.g. Vercel Settings → Environment Variables) and redeploy.');
}

(async () => {
  await connectDB(MONGODB_URI);
  app.listen(PORT, () => {
    console.log(`[server] Listening on http://localhost:${PORT}`);
  });
})();
