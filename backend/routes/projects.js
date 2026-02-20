const express = require('express');
const router = express.Router();
const {
  createProject,
  getProjects,
  getProject,
  updateProject,
  applyToProject,
  handleApplication,
  getSuggestions,
  getRecommendations,
  addTask,
  updateTask
} = require('../controllers/projectController');
const { protect } = require('../middleware/auth');

router.post('/', protect, createProject);
router.get('/', protect, getProjects);
router.get('/recommendations', protect, getRecommendations);
router.get('/:id', protect, getProject);
router.put('/:id', protect, updateProject);
router.post('/:id/apply', protect, applyToProject);
router.post('/:id/applications', protect, handleApplication);
router.get('/:id/suggestions', protect, getSuggestions);
router.post('/:id/tasks', protect, addTask);
router.put('/:id/tasks/:taskId', protect, updateTask);

module.exports = router;
