const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');

const healthRoutes = require('./routes/healthRoutes');
const calculationRoutes = require('./routes/calculationRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const chatbotRoutes = require('./routes/chatbotRoutes');
const { generalLimiter } = require('./middleware/rateLimiter');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

app.use(helmet());
app.use(compression());

const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
app.use(
  cors({
    origin: [clientUrl, 'http://localhost:5173', 'http://127.0.0.1:5173'],
    credentials: false,
  })
);

app.use(express.json({ limit: '64kb' }));

app.use('/api', generalLimiter);
app.use('/api/health', healthRoutes);
app.use('/api/calculations', calculationRoutes);
app.use('/api/dashboard', dashboardRoutes);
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
