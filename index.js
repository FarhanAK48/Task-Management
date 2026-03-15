// require('dotenv').config();

const express = require('express');
const cors = require('cors');

const sequelize = require('./config/database');

// Import Models
const User = require('./models/User');
const Project = require('./models/Project');
const Task = require('./models/Task');
const TaskLog = require('./models/Task-log');

// ✅ ADD THIS LINE
const userRoutes = require('./routes/userRoutes');
const projectRoutes = require('./routes/projectRoutes');
const taskRoutes = require('./routes/taskRoutes');
const taskLogRoutes = require('./routes/taskLogRoutes')
const app = express();

app.use(cors());
app.use(express.json());

/*
|--------------------------------------------------------------------------
| Associations
|--------------------------------------------------------------------------
*/

// User → Projects
User.hasMany(Project, { foreignKey: 'owner_id' });
Project.belongsTo(User, { foreignKey: 'owner_id' });

// User → Tasks
User.hasMany(Task, { foreignKey: 'assigned_to' });
Task.belongsTo(User, { foreignKey: 'assigned_to' });

// Project → Tasks
Project.hasMany(Task, { foreignKey: 'project_id' });
Task.belongsTo(Project, { foreignKey: 'project_id' });

// Task → TaskLogs
Task.hasMany(TaskLog, { foreignKey: 'task_id' });
TaskLog.belongsTo(Task, { foreignKey: 'task_id' });

/*
|--------------------------------------------------------------------------
| Routes
|--------------------------------------------------------------------------
*/

// ✅ Now this will work
app.use('/api/users', userRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/task-logs', taskLogRoutes);
app.get('/', (req, res) => {
  res.send('🚀 Task Management API Running');
});

/*
|--------------------------------------------------------------------------
| Database Sync & Server Start
|--------------------------------------------------------------------------
*/

sequelize.authenticate()
  .then(() => {
    console.log('✅ Database connected successfully');
    return sequelize.sync({ alter: true });
  })
  .then(() => {
    console.log('✅ All models synced');

    const PORT = process.env.PORT || 3000;

    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ Database error:', err);
  });
