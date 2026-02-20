const Message = require('../models/Message');
const Interview = require('../models/Interview');
const Notification = require('../models/Notification');

module.exports = (io) => {
  io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    socket.on('join-project', (projectId) => {
      socket.join(`project-${projectId}`);
    });

    socket.on('leave-project', (projectId) => {
      socket.leave(`project-${projectId}`);
    });

    socket.on('send-message', async (data) => {
      try {
        const message = await Message.create(data);
        await message.populate('sender', 'username profile.name');
        io.to(`project-${data.project}`).emit('new-message', message);
      } catch (error) {
        socket.emit('error', error.message);
      }
    });

    socket.on('join-interview', (interviewId) => {
      socket.join(`interview-${interviewId}`);
    });

    socket.on('send-interview-message', async (data) => {
      try {
        const interview = await Interview.findById(data.interviewId);
        interview.messages.push({ sender: data.sender, content: data.content });
        await interview.save();
        io.to(`interview-${data.interviewId}`).emit('new-interview-message', {
          sender: data.sender,
          content: data.content,
          createdAt: new Date()
        });
      } catch (error) {
        socket.emit('error', error.message);
      }
    });

    socket.on('join-notifications', (userId) => {
      socket.join(`user-${userId}`);
    });

    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
    });
  });

  return io;
};
