import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { projectAPI } from '../services/api';

const CreateProject = () => {
  const [formData, setFormData] = useState({
    title: '', description: '', category: 'Hackathon', teamSize: 3, deadline: '', weeklyCommitment: '', status: 'Open'
  });
  const [requiredSkills, setRequiredSkills] = useState([]);
  const [newSkill, setNewSkill] = useState({ skill: '', minProficiency: 'Beginner' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await projectAPI.create({ ...formData, requiredSkills });
      navigate('/dashboard');
    } catch (error) {
      console.error('Error creating project:', error);
    }
  };

  const addSkill = () => {
    if (newSkill.skill) {
      setRequiredSkills([...requiredSkills, newSkill]);
      setNewSkill({ skill: '', minProficiency: 'Beginner' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="container mx-auto max-w-3xl">
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <h2 className="text-3xl font-bold mb-6">Create New Project</h2>
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Title</label>
              <input type="text" className="w-full px-4 py-2 border rounded-lg" value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Description</label>
              <textarea className="w-full px-4 py-2 border rounded-lg" rows="4" value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })} required />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Category</label>
              <select className="w-full px-4 py-2 border rounded-lg" value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}>
                <option value="Hackathon">Hackathon</option>
                <option value="Research">Research</option>
                <option value="Startup">Startup</option>
                <option value="Academic">Academic</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Required Skills</label>
              <div className="flex gap-2 mb-2">
                <input type="text" placeholder="Skill name" className="flex-1 px-4 py-2 border rounded-lg"
                  value={newSkill.skill} onChange={(e) => setNewSkill({ ...newSkill, skill: e.target.value })} />
                <select className="px-4 py-2 border rounded-lg" value={newSkill.minProficiency}
                  onChange={(e) => setNewSkill({ ...newSkill, minProficiency: e.target.value })}>
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
                <button type="button" onClick={addSkill} className="bg-secondary text-white px-4 py-2 rounded">Add</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {requiredSkills.map((skill, index) => (
                  <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
                    {skill.skill} (Min: {skill.minProficiency})
                  </span>
                ))}
              </div>
            </div>
            <button type="submit" className="w-full bg-primary text-white py-2 rounded-lg hover:bg-blue-600">Create Project</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateProject;
