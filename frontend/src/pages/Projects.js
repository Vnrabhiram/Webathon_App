import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { projectAPI } from '../services/api';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [filters, setFilters] = useState({
    category: '',
    status: 'Open',
    skills: ''
  });

  useEffect(() => {
    loadProjects();
  }, [filters]);

  const loadProjects = async () => {
    try {
      const { data } = await projectAPI.getAll(filters);
      setProjects(data.projects);
    } catch (error) {
      console.error('Error loading projects:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold mb-6">Browse Projects</h2>

        <div className="bg-white p-4 rounded-lg shadow mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-gray-700 mb-2">Category</label>
              <select
                className="w-full px-4 py-2 border rounded-lg"
                value={filters.category}
                onChange={(e) => setFilters({ ...filters, category: e.target.value })}
              >
                <option value="">All Categories</option>
                <option value="Hackathon">Hackathon</option>
                <option value="Research">Research</option>
                <option value="Startup">Startup</option>
                <option value="Academic">Academic</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-700 mb-2">Status</label>
              <select
                className="w-full px-4 py-2 border rounded-lg"
                value={filters.status}
                onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              >
                <option value="">All Status</option>
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-700 mb-2">Skills</label>
              <input
                type="text"
                className="w-full px-4 py-2 border rounded-lg"
                placeholder="e.g., React, Python"
                value={filters.skills}
                onChange={(e) => setFilters({ ...filters, skills: e.target.value })}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div key={project._id} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
              <h3 className="text-xl font-bold mb-2">{project.title}</h3>
              <p className="text-gray-600 mb-4">{project.description.substring(0, 150)}...</p>
              <div className="flex gap-2 mb-4">
                <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">{project.category}</span>
                <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">{project.status}</span>
              </div>
              <div className="mb-4">
                <p className="text-sm text-gray-600">Team: {project.members.length}/{project.teamSize}</p>
              </div>
              <Link
                to={`/projects/${project._id}`}
                className="block text-center bg-primary text-white py-2 rounded hover:bg-blue-600"
              >
                View Details
              </Link>
            </div>
          ))}
        </div>

        {projects.length === 0 && (
          <div className="text-center text-gray-500 py-12">
            No projects found
          </div>
        )}
      </div>
    </div>
  );
};

export default Projects;
