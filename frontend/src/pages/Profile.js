import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { userAPI } from '../services/api';

const Profile = () => {
  const { user, loadUser } = useAuth();
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({ name: '', branch: '', year: '', bio: '', availability: 'Available' });
  const [skills, setSkills] = useState([]);
  const [newSkill, setNewSkill] = useState({ name: '', proficiency: 'Beginner' });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.profile.name || '',
        branch: user.profile.branch || '',
        year: user.profile.year || '',
        bio: user.profile.bio || '',
        availability: user.profile.availability || 'Available'
      });
      setSkills(user.profile.skills || []);
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await userAPI.updateProfile({ ...formData, skills });
      await loadUser();
      setEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  const addSkill = () => {
    if (newSkill.name) {
      setSkills([...skills, newSkill]);
      setNewSkill({ name: '', proficiency: 'Beginner' });
    }
  };

  const removeSkill = (index) => {
    setSkills(skills.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="container mx-auto max-w-3xl">
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold">Profile</h2>
            <button onClick={() => setEditing(!editing)} className="bg-primary text-white px-4 py-2 rounded hover:bg-blue-600">
              {editing ? 'Cancel' : 'Edit Profile'}
            </button>
          </div>

          {editing ? (
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Name</label>
                <input type="text" className="w-full px-4 py-2 border rounded-lg" value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Branch</label>
                <input type="text" className="w-full px-4 py-2 border rounded-lg" value={formData.branch}
                  onChange={(e) => setFormData({ ...formData, branch: e.target.value })} />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Skills</label>
                <div className="flex gap-2 mb-2">
                  <input type="text" placeholder="Skill name" className="flex-1 px-4 py-2 border rounded-lg"
                    value={newSkill.name} onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })} />
                  <select className="px-4 py-2 border rounded-lg" value={newSkill.proficiency}
                    onChange={(e) => setNewSkill({ ...newSkill, proficiency: e.target.value })}>
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                  <button type="button" onClick={addSkill} className="bg-secondary text-white px-4 py-2 rounded">Add</button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, index) => (
                    <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full flex items-center gap-2">
                      {skill.name} ({skill.proficiency})
                      <button type="button" onClick={() => removeSkill(index)} className="text-red-600">×</button>
                    </span>
                  ))}
                </div>
              </div>
              <button type="submit" className="w-full bg-primary text-white py-2 rounded-lg hover:bg-blue-600">Save Changes</button>
            </form>
          ) : (
            <div>
              <div className="mb-4"><h3 className="text-gray-600 font-semibold">Name</h3><p className="text-lg">{user?.profile?.name}</p></div>
              <div className="mb-4"><h3 className="text-gray-600 font-semibold">Skills</h3>
                <div className="flex flex-wrap gap-2 mt-2">
                  {user?.profile?.skills?.map((skill, index) => (
                    <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full">{skill.name} ({skill.proficiency})</span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
