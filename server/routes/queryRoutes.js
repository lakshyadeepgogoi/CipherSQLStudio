const express = require('express');
const router = express.Router();
const { executeQuery } = require('../controllers/queryController');
const { queryLimiter } = require('../middleware/rateLimiter');

router.post('/execute', queryLimiter, executeQuery);

module.exports = router;
