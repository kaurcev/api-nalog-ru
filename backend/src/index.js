require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const apiRoutes = require('./routes/apiRoutes');
const errorHandler = require('./middlewares/errorHandler');
const cache = require('./utils/cache');

const app = express();
const PORT = Number(process.env.PORT) || 3001;

app.set('trust proxy', 1);
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '256kb' }));
app.use(express.urlencoded({ extended: true }));

const apiLimiter = rateLimit({
  windowMs: Number(process.env.RATE_LIMIT_WINDOW_MS) || 60 * 1000,
  max: Number(process.env.RATE_LIMIT_MAX) || 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    status: false,
    message: 'Превышен лимит запросов к API. Повторите попытку через минуту.'
  }
});

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'fns-api-backend',
    redisConnected: cache.isRedisReady,
    uptime: Math.floor(process.uptime())
  });
});

app.use('/api', apiLimiter, apiRoutes);

app.use((req, res) => {
  res.status(404).json({
    status: false,
    message: 'Маршрут API не найден'
  });
});

app.use(errorHandler);

const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`Микросервис FNS API запущен на порту ${PORT}`);
});

async function shutdown(signal) {
  console.log(`Получен сигнал ${signal}, завершение работы...`);
  server.close(async () => {
    await cache.disconnect();
    process.exit(0);
  });
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));

module.exports = app;

