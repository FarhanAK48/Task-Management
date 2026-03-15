const Task = require('../models/Task');
const Project = require('../models/Project');
const User = require('../models/User');
const TaskLog = require('../models/Task-log'); 
const { Op } = require('sequelize');

module.exports = {

  createTask: async (req, res) => {
    try {
      const { title, description, project_id, assigned_to } = req.body;

      if (!title || !project_id || !assigned_to) {
        return res.status(400).json({ error: 'Required fields missing' });
      }

      const project = await Project.findByPk(project_id);
      if (!project) {
        return res.status(404).json({ error: 'Project not found' });
      }

      const user = await User.findByPk(assigned_to);
      if (!user) {
        return res.status(404).json({ error: 'Assigned user not found' });
      }

      const task = await Task.create({
        title,
        description,
        project_id,
        assigned_to,
        status: 'pending'
      });

      // 🔥 CREATE LOG HERE
      await TaskLog.create({
        task_id: task.id,
        action: 'Task created'
      });

      res.status(201).json({
        message: 'Task created successfully',
        task
      });

    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Server error' });
    }
  },

  // ✅ Get All Tasks (JOIN)
  getTasks: async (req, res) => {
    try {
      const { page = 1, limit = 10, status, search } = req.query;

      const offset = (page - 1) * limit;

      // Build WHERE clause dynamically
      const where = {};
      if (status) where.status = status;
      if (search) where.title = { [Op.like]: `%${search}%` }; // SQL LIKE

      const { count, rows } = await Task.findAndCountAll({
        where,
        include: [
          { model: Project, attributes: ['id', 'name'] },
          { model: User, attributes: ['id', 'name', 'email'] }
        ],
        limit: parseInt(limit),
        offset: parseInt(offset),
        order: [['created_at', 'DESC']]
      });

      res.json({
        total: count,
        page: parseInt(page),
        pages: Math.ceil(count / limit),
        tasks: rows
      });

    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Server error' });
    }
  },
//   getTasks: async (req, res) => {
//     try {
//       const tasks = await Task.findAll({
//         include: [
//           {
//             model: Project,
//             attributes: ['id', 'name']
//           },
//           {
//             model: User,
//             attributes: ['id', 'name', 'email']
//           }
//         ]
//       });

//       res.json({ tasks });

//     } catch (error) {
//       console.error(error);
//       res.status(500).json({ error: 'Server error' });
//     }
//   },

  // ✅ Update Task Status
  updateTaskStatus: async (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;

      const task = await Task.findByPk(id);
      if (!task) {
        return res.status(404).json({ error: 'Task not found' });
      }

      task.status = status;
      await task.save();

      // 🔥 CREATE LOG HERE
      await TaskLog.create({
        task_id: task.id,
        action: `Status changed to ${status}`
      });

      res.json({
        message: 'Task status updated',
        task
      });

    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Server error' });
    }
  }

};


// const Task = require('../models/Task');
// const Project = require('../models/Project');
// const User = require('../models/User');

// module.exports = {

//   createTask: async (req, res) => {
//     try {
//       const { title, description, project_id, assigned_to } = req.body;

//       if (!title || !project_id || !assigned_to) {
//         return res.status(400).json({ error: 'Required fields missing' });
//       }

//       const project = await Project.findByPk(project_id);
//       if (!project) {
//         return res.status(404).json({ error: 'Project not found' });
//       }

//       const user = await User.findByPk(assigned_to);
//       if (!user) {
//         return res.status(404).json({ error: 'Assigned user not found' });
//       }

//       const task = await Task.create({
//         title,
//         description,
//         project_id,
//         assigned_to,
//         status: 'pending'
//       });

//       res.status(201).json({
//         message: 'Task created successfully',
//         task
//       });

//     } catch (error) {
//       console.error(error);
//       res.status(500).json({ error: 'Server error' });
//     }
//   },

//   getTasks: async (req, res) => {
//     try {
//       const tasks = await Task.findAll({
//         include: [
//           {
//             model: Project,
//             attributes: ['id', 'name']  
//           },
//           {
//             model: User,
//             attributes: ['id', 'name', 'email'] 
//           }
//         ]
//       });

//       res.json({ tasks });

//     } catch (error) {
//       console.error(error);
//       res.status(500).json({ error: 'Server error' });
//     }
//   },

//   updateTaskStatus: async (req, res) => {
//     try {
//       const { id } = req.params;
//       const { status } = req.body;

//       const task = await Task.findByPk(id);
//       if (!task) {
//         return res.status(404).json({ error: 'Task not found' });
//       }

//       task.status = status;
//       await task.save();

//       res.json({
//         message: 'Task status updated',
//         task
//       });

//     } catch (error) {
//       console.error(error);
//       res.status(500).json({ error: 'Server error' });
//     }
//   }

// };
