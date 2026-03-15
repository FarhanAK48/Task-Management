const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const TaskLog = sequelize.define('TaskLog', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  task_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  action: {
    type: DataTypes.STRING,
    allowNull: false
  },
  created_at: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'tasks_logs',
  timestamps: false
});

module.exports = TaskLog; // do NOT require Task here
