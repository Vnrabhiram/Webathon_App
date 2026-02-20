const Interview = require('../models/Interview');
const Project = require('../models/Project');
const Notification = require('../models/Notification');

exports.createInterview = async (req, res) => {
  try {
    const { projectId, applicantId } = req.body;

    const project = await Project.findById(projectId);
    if (!project || project.host.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    const interview = await Interview.create({
      project: projectId,
      host: req.user.id,
      applicant: applicantId
    });

    await Notification.create({
      user: applicantId,
      type: 'interview',
      title: 'Interview Request',
      message: `${req.user.username} wants to interview you for ${project.title}`,
      link: `/interviews/${interview._id}`
    });

    res.status(201).json({ success: true, interview });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getInterviews = async (req, res) => {
  try {
    const interviews = await Interview.find({
      $or: [{ host: req.user.id }, { applicant: req.user.id }]
    })
      .populate('project', 'title')
      .populate('host', 'username profile.name')
      .populate('applicant', 'username profile.name')
      .sort('-createdAt');

    res.json({ success: true, interviews });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getInterview = async (req, res) => {
  try {
    const interview = await Interview.findById(req.params.id)
      .populate('project', 'title')
      .populate('host', 'username profile')
      .populate('applicant', 'username profile')
      .populate('messages.sender', 'username profile.name');

    if (!interview) {
      return res.status(404).json({ success: false, message: 'Interview not found' });
    }

    if (interview.host.toString() !== req.user.id && interview.applicant.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    res.json({ success: true, interview });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.sendInterviewMessage = async (req, res) => {
  try {
    const { content } = req.body;
    const interview = await Interview.findById(req.params.id);

    if (!interview) {
      return res.status(404).json({ success: false, message: 'Interview not found' });
    }

    if (interview.host.toString() !== req.user.id && interview.applicant.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    interview.messages.push({ sender: req.user.id, content });
    await interview.save();

    res.json({ success: true, interview });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
