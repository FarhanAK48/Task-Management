const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController');
const roleCheck = require('../middleware/roleMiddleware');

// All CRUD routes
router.post('/', roleCheck(['admin']), projectController.createProject);
router.get('/', projectController.getProjects);
router.put('/:id', roleCheck(['admin']), projectController.updateProject);
router.delete('/:id', roleCheck(['admin']), projectController.deleteProject);

module.exports = router;
