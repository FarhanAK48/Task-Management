const express = require('express');
const router = express.Router();
const taskLogController = require('../controllers/taskLogController');
const authMiddleware = require('../middleware/authMiddleware');

// Get all task logs
router.get('/', authMiddleware, taskLogController.getAllLogs);

// Get logs by task ID
router.get('/task/:taskId', authMiddleware, taskLogController.getLogsByTask);

module.exports = router;
