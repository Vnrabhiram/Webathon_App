const express = require('express');
const router = express.Router();
const { updateProfile, getProfile, searchUsers } = require('../controllers/userController');
const { protect } = require('../middleware/auth');

router.put('/profile', protect, updateProfile);
router.get('/profile/:id', protect, getProfile);
router.get('/search', protect, searchUsers);

module.exports = router;
