const Project = require('../models/Project');
const User = require('../models/User');

module.exports = {
  // Create Project (Admin only)
  createProject: async (req, res) => {
    try {
      const { name, description, owner_id } = req.body;
      if (!name || !owner_id) {
        return res.status(400).json({ error: 'Name and Owner ID required' });
      }

      const owner = await User.findByPk(owner_id);
      if (!owner) return res.status(404).json({ error: 'Owner not found' });

      const project = await Project.create({ name, description, owner_id });
      res.status(201).json({ message: 'Project created', project });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Server error' });
    }
  },

  // Get all projects
  getProjects: async (req, res) => {
    try {
      const projects = await Project.findAll({
        include: [{ model: User, attributes: ['id', 'name', 'email', 'role'] }],
      });
      res.json({ projects });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Server error' });
    }
  },

  // Update Project (Admin only)
  updateProject: async (req, res) => {
    try {
      const { id } = req.params;
      const { name, description, owner_id } = req.body;

      const project = await Project.findByPk(id);
      if (!project) return res.status(404).json({ error: 'Project not found' });

      if (owner_id) {
        const owner = await User.findByPk(owner_id);
        if (!owner) return res.status(404).json({ error: 'Owner not found' });
        project.owner_id = owner_id;
      }

      if (name) project.name = name;
      if (description) project.description = description;

      await project.save();
      res.json({ message: 'Project updated', project });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Server error' });
    }
  },

  // Delete Project (Admin only)
  deleteProject: async (req, res) => {
    try {
      const { id } = req.params;
      const project = await Project.findByPk(id);
      if (!project) return res.status(404).json({ error: 'Project not found' });

      await project.destroy();
      res.json({ message: 'Project deleted' });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Server error' });
    }
  },
};
