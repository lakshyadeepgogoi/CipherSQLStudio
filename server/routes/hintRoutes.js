const express = require('express');
const router = express.Router();
const { getHint } = require('../controllers/hintController');
const { hintLimiter } = require('../middleware/rateLimiter');

router.post('/', hintLimiter, getHint);

module.exports = router;
