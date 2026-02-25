const rateLimit = require('express-rate-limit');


const queryLimiter = rateLimit({
    windowMs: 1 * 60 * 1000, // 1 minute
    max: 30, // 30 queries per minute
    message: {
        success: false,
        message: 'Too many query requests. Please wait a moment before trying again.',
    },
    standardHeaders: true,
    legacyHeaders: false,
});

// Rate limiter for LLM hints (more restrictive)
const hintLimiter = rateLimit({
    windowMs: 1 * 60 * 1000, // 1 minute
    max: 5, // 5 hint requests per minute
    message: {
        success: false,
        message: 'Too many hint requests. Please try again in a minute.',
    },
    standardHeaders: true,
    legacyHeaders: false,
});


const apiLimiter = rateLimit({
    windowMs: 1 * 60 * 1000,
    max: 100,
    message: {
        success: false,
        message: 'Too many requests. Please slow down.',
    },
    standardHeaders: true,
    legacyHeaders: false,
});

module.exports = { queryLimiter, hintLimiter, apiLimiter };
