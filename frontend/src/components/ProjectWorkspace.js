import React, { useState, useEffect } from 'react';
import { messageAPI, projectAPI } from '../services/api';
import { useSocket } from '../context/SocketContext';
import { useAuth } from '../context/AuthContext';

const ProjectWorkspace = ({ projectId }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [thread, setThread] = useState('general');
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState({ title: '', description: '', status: 'To Do' });
  const socket = useSocket();
  const { user } = useAuth();

  useEffect(() => {
    loadMessages();
    loadTasks();

    if (socket) {
      socket.emit('join-project', projectId);
      socket.on('new-message', (message) => {
        setMessages((prev) => [...prev, message]);
      });

      return () => {
        socket.emit('leave-project', projectId);
        socket.off('new-message');
      };
    }
  }, [projectId, socket, thread]);

  const loadMessages = async () => {
    try {
      const { data } = await messageAPI.getMessages(projectId, { thread });
      setMessages(data.messages);
    } catch (error) {
      console.error('Error loading messages:', error);
    }
  };

  const loadTasks = async () => {
    try {
      const { data } = await projectAPI.getOne(projectId);
      setTasks(data.project.tasks || []);
    } catch (error) {
      console.error('Error loading tasks:', error);
    }
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    try {
      await messageAPI.sendMessage(projectId, { content: newMessage, thread });
      setNewMessage('');
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  const addTask = async (e) => {
    e.preventDefault();
    try {
      await projectAPI.addTask(projectId, newTask);
      setNewTask({ title: '', description: '', status: 'To Do' });
      loadTasks();
    } catch (error) {
      console.error('Error adding task:', error);
    }
  };

  const updateTaskStatus = async (taskId, status) => {
    try {
      await projectAPI.updateTask(projectId, taskId, { status });
      loadTasks();
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-lg">
      <h3 className="text-2xl font-bold mb-6">Project Workspace</h3>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <h4 className="text-xl font-semibold mb-4">Group Chat</h4>
          <div className="mb-4">
            <select
              className="w-full px-4 py-2 border rounded-lg"
              value={thread}
              onChange={(e) => setThread(e.target.value)}
            >
              <option value="general">General</option>
              <option value="backend">Backend</option>
              <option value="frontend">Frontend</option>
              <option value="design">Design</option>
            </select>
          </div>
          <div className="border rounded-lg p-4 h-96 overflow-y-auto mb-4">
            {messages.map((msg, index) => (
              <div key={index} className="mb-3">
                <p className="text-sm font-semibold">{msg.sender.profile.name}</p>
                <p className="text-gray-700">{msg.content}</p>
                <p className="text-xs text-gray-500">{new Date(msg.createdAt).toLocaleString()}</p>
              </div>
            ))}
          </div>
          <form onSubmit={sendMessage} className="flex gap-2">
            <input
              type="text"
              className="flex-1 px-4 py-2 border rounded-lg"
              placeholder="Type a message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
            />
            <button type="submit" className="bg-primary text-white px-6 py-2 rounded-lg">Send</button>
          </form>
        </div>

        <div>
          <h4 className="text-xl font-semibold mb-4">Task Board</h4>
          <form onSubmit={addTask} className="mb-4">
            <input
              type="text"
              className="w-full px-4 py-2 border rounded-lg mb-2"
              placeholder="Task title"
              value={newTask.title}
              onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
            />
            <button type="submit" className="bg-secondary text-white px-4 py-2 rounded">Add Task</button>
          </form>

          <div className="space-y-4">
            {['To Do', 'In Progress', 'Done'].map((status) => (
              <div key={status} className="border rounded-lg p-4">
                <h5 className="font-semibold mb-2">{status}</h5>
                {tasks.filter(t => t.status === status).map((task) => (
                  <div key={task._id} className="bg-gray-50 p-2 rounded mb-2">
                    <p className="font-medium">{task.title}</p>
                    <select
                      className="text-sm mt-1 border rounded px-2 py-1"
                      value={task.status}
                      onChange={(e) => updateTaskStatus(task._id, e.target.value)}
                    >
                      <option value="To Do">To Do</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Done">Done</option>
                    </select>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectWorkspace;
