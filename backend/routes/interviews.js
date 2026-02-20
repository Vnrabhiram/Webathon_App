const express = require('express');
const router = express.Router();
const { createInterview, getInterviews, getInterview, sendInterviewMessage } = require('../controllers/interviewController');
const { protect } = require('../middleware/auth');

router.post('/', protect, createInterview);
router.get('/', protect, getInterviews);
router.get('/:id', protect, getInterview);
router.post('/:id/messages', protect, sendInterviewMessage);

module.exports = router;
