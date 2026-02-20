import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api'
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  signup: (data) => API.post('/auth/signup', data),
  login: (data) => API.post('/auth/login', data),
  verifyEmail: (token) => API.get(`/auth/verify-email/${token}`),
  forgotPassword: (data) => API.post('/auth/forgot-password', data),
  resetPassword: (data) => API.post('/auth/reset-password', data),
  getMe: () => API.get('/auth/me')
};

export const userAPI = {
  updateProfile: (data) => API.put('/users/profile', data),
  getProfile: (id) => API.get(`/users/profile/${id}`),
  searchUsers: (params) => API.get('/users/search', { params })
};

export const projectAPI = {
  create: (data) => API.post('/projects', data),
  getAll: (params) => API.get('/projects', { params }),
  getOne: (id) => API.get(`/projects/${id}`),
  update: (id, data) => API.put(`/projects/${id}`, data),
  apply: (id) => API.post(`/projects/${id}/apply`),
  handleApplication: (id, data) => API.post(`/projects/${id}/applications`, data),
  getSuggestions: (id) => API.get(`/projects/${id}/suggestions`),
  getRecommendations: () => API.get('/projects/recommendations'),
  addTask: (id, data) => API.post(`/projects/${id}/tasks`, data),
  updateTask: (id, taskId, data) => API.put(`/projects/${id}/tasks/${taskId}`, data)
};

export const messageAPI = {
  getMessages: (projectId, params) => API.get(`/messages/${projectId}`, { params }),
  sendMessage: (projectId, data) => API.post(`/messages/${projectId}`, data)
};

export const interviewAPI = {
  create: (data) => API.post('/interviews', data),
  getAll: () => API.get('/interviews'),
  getOne: (id) => API.get(`/interviews/${id}`),
  sendMessage: (id, data) => API.post(`/interviews/${id}/messages`, data)
};

export const notificationAPI = {
  getAll: () => API.get('/notifications'),
  markAsRead: (id) => API.put(`/notifications/${id}/read`),
  markAllAsRead: () => API.put('/notifications/read-all')
};

export default API;
