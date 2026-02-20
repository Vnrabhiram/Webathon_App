const Project = require('../models/Project');
const User = require('../models/User');
const Notification = require('../models/Notification');
const { findMatchingCandidates } = require('../utils/matching');

exports.createProject = async (req, res) => {
  try {
    const project = await Project.create({
      ...req.body,
      host: req.user.id,
      members: [req.user.id]
    });

    await User.findByIdAndUpdate(req.user.id, {
      $push: { activeProjects: project._id }
    });

    res.status(201).json({ success: true, project });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getProjects = async (req, res) => {
  try {
    const { skills, role, category, status } = req.query;
    const query = {};

    if (skills) query['requiredSkills.skill'] = { $in: skills.split(',') };
    if (role) query['requiredRoles.role'] = role;
    if (category) query.category = category;
    if (status) query.status = status;

    const projects = await Project.find(query)
      .populate('host', 'username profile.name')
      .populate('members', 'username profile.name')
      .sort('-createdAt');

    res.json({ success: true, projects });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate('host', 'username profile')
      .populate('members', 'username profile')
      .populate('applications.user', 'username profile');

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    res.json({ success: true, project });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    if (project.host.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    Object.assign(project, req.body);
    await project.save();

    res.json({ success: true, project });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.applyToProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    const alreadyApplied = project.applications.some(
      app => app.user.toString() === req.user.id
    );

    if (alreadyApplied) {
      return res.status(400).json({ success: false, message: 'Already applied' });
    }

    project.applications.push({ user: req.user.id });
    await project.save();

    await Notification.create({
      user: project.host,
      type: 'application',
      title: 'New Application',
      message: `${req.user.username} applied to ${project.title}`,
      link: `/projects/${project._id}`
    });

    res.json({ success: true, message: 'Application submitted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.handleApplication = async (req, res) => {
  try {
    const { applicationId, status } = req.body;
    const project = await Project.findById(req.params.id);

    if (!project || project.host.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    const application = project.applications.id(applicationId);
    if (!application) {
      return res.status(404).json({ success: false, message: 'Application not found' });
    }

    application.status = status;

    if (status === 'Accepted') {
      project.members.push(application.user);
      await User.findByIdAndUpdate(application.user, {
        $push: { activeProjects: project._id },
        $inc: { selectionFrequency: 1 }
      });
    }

    await project.save();

    await Notification.create({
      user: application.user,
      type: 'selection',
      title: `Application ${status}`,
      message: `Your application to ${project.title} was ${status.toLowerCase()}`,
      link: `/projects/${project._id}`
    });

    res.json({ success: true, project });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getSuggestions = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    const candidates = await findMatchingCandidates(project);
    res.json({ success: true, candidates });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getRecommendations = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const userSkills = user.profile.skills.map(s => s.name);

    const projects = await Project.find({
      status: 'Open',
      'requiredSkills.skill': { $in: userSkills },
      host: { $ne: req.user.id },
      members: { $ne: req.user.id }
    })
      .populate('host', 'username profile.name')
      .limit(10);

    res.json({ success: true, projects });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.addTask = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    if (!project.members.includes(req.user.id)) {
      return res.status(403).json({ success: false, message: 'Not a member' });
    }

    project.tasks.push(req.body);
    await project.save();

    res.json({ success: true, project });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateTask = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    const task = project.tasks.id(req.params.taskId);
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    Object.assign(task, req.body);
    await project.save();

    res.json({ success: true, project });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
