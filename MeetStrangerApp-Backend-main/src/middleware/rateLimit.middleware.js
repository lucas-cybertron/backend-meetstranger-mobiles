const rateLimit = require('express-rate-limit');

const authRateLimit = Number(process.env.AUTH_RATE_LIMIT)
  || (process.env.NODE_ENV === 'production' ? 5 : 20);

const authLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minuto
  max: authRateLimit,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many authentication attempts, please try again later.',
  },
});

const chatLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minuto
  max: Number(process.env.CHAT_RATE_LIMIT) || 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests, please slow down.',
  },
});

const messageLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minuto
  max: Number(process.env.MESSAGE_RATE_LIMIT) || 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many messages, please slow down.',
  },
});

module.exports = {
  authLimiter,
  chatLimiter,
  messageLimiter,
};