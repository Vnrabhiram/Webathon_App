const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, enum: ['Hackathon', 'Research', 'Startup', 'Academic', 'Other'], required: true },
  host: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  teamSize: { type: Number, required: true },
  requiredRoles: [{
    role: String,
    count: Number
  }],
  requiredSkills: [{
    skill: String,
    minProficiency: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'] }
  }],
  deadline: Date,
  weeklyCommitment: String,
  status: { type: String, enum: ['Open', 'In Progress', 'Completed'], default: 'Open' },
  members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  applications: [{
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    status: { type: String, enum: ['Pending', 'Accepted', 'Rejected'], default: 'Pending' },
    appliedAt: { type: Date, default: Date.now }
  }],
  tasks: [{
    title: String,
    description: String,
    status: { type: String, enum: ['To Do', 'In Progress', 'Done'], default: 'To Do' },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    createdAt: { type: Date, default: Date.now }
  }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Project', projectSchema);
