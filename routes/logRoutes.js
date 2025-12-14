const router = require('express').Router();
const ingestLog = require('../controllers/logController').ingestLog;
const authenticateProject = require('../middlewares/authMiddleware');
const logLimiter = require('../middlewares/rateLimiter');

router.post('/', logLimiter, authenticateProject, ingestLog);

module.exports = router;
