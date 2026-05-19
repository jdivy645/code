const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');

const healthRoutes = require('./routes/healthRoutes');
const calculationRoutes = require('./routes/calculationRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const leaderboardRoutes = require('./routes/leaderboardRoutes');
const certificateRoutes = require('./routes/certificateRoutes');
const chatbotRoutes = require('./routes/chatbotRoutes');
const { generalLimiter } = require('./middleware/rateLimiter');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

app.use(helmet());
app.use(compression());

// Allow the local Vite dev server, the deployed frontend (CLIENT_URL), and
// same-origin requests (the typical Vercel monorepo case where the SPA and
// /api are served from one domain — browser sends no Origin header, so cors
// passes through). Set CLIENT_URL in production to lock cross-origin access.
const allowedOrigins = new Set([
  'http://localhost:5173',
  'http://127.0.0.1:5173',
]);
if (process.env.CLIENT_URL) allowedOrigins.add(process.env.CLIENT_URL);

app.use(
  cors({
    origin(origin, cb) {
      if (!origin) return cb(null, true);
      if (allowedOrigins.has(origin)) return cb(null, true);
      return cb(new Error(`CORS: origin ${origin} not allowed`));
    },
    credentials: false,
  })
);

app.use(express.json({ limit: '64kb' }));

app.use('/api', generalLimiter);
app.use('/api/health', healthRoutes);
app.use('/api/calculations', calculationRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/leaderboard', leaderboardRoutes);
app.use('/api/certificates', certificateRoutes);
app.use('/api/chatbot', chatbotRoutes);

app.get('/', (req, res) => {
  res.json({
    name: 'Rajasthan Carbon Mitra API',
    docs: '/api/health',
  });
});

app.use(notFound);
app.use(errorHandler);

module.exports = app;
