const TaskLog = require('../models/Task-log');
const Task = require('../models/Task');

// Get all logs
exports.getAllLogs = async (req, res) => {
  try {
    const logs = await TaskLog.findAll({
      include: [
        {
          model: Task,
          attributes: ['id', 'title', 'status'],
        },
      ],
      order: [['created_at', 'DESC']] // latest first
    });

    res.json({ logs });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};

// Get logs by Task ID
exports.getLogsByTask = async (req, res) => {
  const { taskId } = req.params;

  try {
    const logs = await TaskLog.findAll({
      where: { task_id: taskId },
      include: [
        {
          model: Task,
          attributes: ['id', 'title', 'status'],
        },
      ],
      order: [['created_at', 'DESC']],
    });

    res.json({ logs });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};
