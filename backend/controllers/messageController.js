const Message = require('../models/Message');
const Project = require('../models/Project');

exports.getMessages = async (req, res) => {
  try {
    const { projectId } = req.params;
    const { thread } = req.query;

    const project = await Project.findById(projectId);
    if (!project || !project.members.includes(req.user.id)) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    const query = { project: projectId };
    if (thread) query.thread = thread;

    const messages = await Message.find(query)
      .populate('sender', 'username profile.name')
      .sort('createdAt');

    res.json({ success: true, messages });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.sendMessage = async (req, res) => {
  try {
    const { projectId } = req.params;
    const { content, thread } = req.body;

    const project = await Project.findById(projectId);
    if (!project || !project.members.includes(req.user.id)) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    const message = await Message.create({
      project: projectId,
      sender: req.user.id,
      content,
      thread: thread || 'general'
    });

    await message.populate('sender', 'username profile.name');

    res.status(201).json({ success: true, message });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
