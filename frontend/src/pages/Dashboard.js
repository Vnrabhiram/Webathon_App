import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { projectAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const [projects, setProjects] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [projectsRes, recsRes] = await Promise.all([
        projectAPI.getAll({ status: 'Open' }),
        projectAPI.getRecommendations()
      ]);
      setProjects(projectsRes.data.projects);
      setRecommendations(recsRes.data.projects);
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-md p-4">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-primary">Smart Campus</h1>
          <div className="flex gap-4">
            <Link to="/profile" className="text-gray-700 hover:text-primary">Profile</Link>
            <Link to="/projects" className="text-gray-700 hover:text-primary">Projects</Link>
            <Link to="/create-project" className="text-gray-700 hover:text-primary">Create Project</Link>
            <Link to="/notifications" className="text-gray-700 hover:text-primary">Notifications</Link>
          </div>
        </div>
      </nav>

      <div className="container mx-auto p-6">
        <h2 className="text-2xl font-bold mb-4">Welcome, {user?.profile?.name}!</h2>

        <div className="mb-8">
          <h3 className="text-xl font-semibold mb-4">Recommended Projects</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recommendations.map((project) => (
              <div key={project._id} className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
                <h4 className="font-bold text-lg mb-2">{project.title}</h4>
                <p className="text-gray-600 text-sm mb-2">{project.description.substring(0, 100)}...</p>
                <div className="flex gap-2 mb-2">
                  <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">{project.category}</span>
                </div>
                <Link to={`/projects/${project._id}`} className="text-primary hover:underline">View Details</Link>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4">All Open Projects</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map((project) => (
              <div key={project._id} className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
                <h4 className="font-bold text-lg mb-2">{project.title}</h4>
                <p className="text-gray-600 text-sm mb-2">{project.description.substring(0, 100)}...</p>
                <div className="flex gap-2 mb-2">
                  <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">{project.category}</span>
                </div>
                <Link to={`/projects/${project._id}`} className="text-primary hover:underline">View Details</Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
