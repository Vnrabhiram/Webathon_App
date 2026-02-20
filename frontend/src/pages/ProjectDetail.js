import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { projectAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import ProjectWorkspace from '../components/ProjectWorkspace';

const ProjectDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [project, setProject] = useState(null);
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    loadProject();
  }, [id]);

  const loadProject = async () => {
    try {
      const { data } = await projectAPI.getOne(id);
      setProject(data.project);
      
      if (data.project.host._id === user.id) {
        const suggestionsRes = await projectAPI.getSuggestions(id);
        setSuggestions(suggestionsRes.data.candidates);
      }
    } catch (error) {
      console.error('Error loading project:', error);
    }
  };

  const handleApply = async () => {
    try {
      await projectAPI.apply(id);
      alert('Application submitted successfully!');
      loadProject();
    } catch (error) {
      console.error('Error applying:', error);
    }
  };

  const handleApplication = async (applicationId, status) => {
    try {
      await projectAPI.handleApplication(id, { applicationId, status });
      loadProject();
    } catch (error) {
      console.error('Error handling application:', error);
    }
  };

  if (!project) return <div>Loading...</div>;

  const isHost = project.host._id === user.id;
  const isMember = project.members.some(m => m._id === user.id);
  const hasApplied = project.applications.some(app => app.user._id === user.id);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="container mx-auto max-w-6xl">
        <div className="bg-white p-8 rounded-lg shadow-lg mb-6">
          <h2 className="text-3xl font-bold mb-4">{project.title}</h2>
          <p className="text-gray-700 mb-4">{project.description}</p>
          <div className="flex gap-4 mb-4">
            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded">{project.category}</span>
            <span className="bg-green-100 text-green-800 px-3 py-1 rounded">{project.status}</span>
          </div>
          <div className="mb-4">
            <h3 className="font-semibold">Required Skills:</h3>
            <div className="flex flex-wrap gap-2 mt-2">
              {project.requiredSkills.map((skill, index) => (
                <span key={index} className="bg-purple-100 text-purple-800 px-3 py-1 rounded">
                  {skill.skill} (Min: {skill.minProficiency})
                </span>
              ))}
            </div>
          </div>
          <div className="mb-4">
            <h3 className="font-semibold">Team Members:</h3>
            <div className="flex flex-wrap gap-2 mt-2">
              {project.members.map((member) => (
                <span key={member._id} className="bg-gray-100 text-gray-800 px-3 py-1 rounded">
                  {member.profile.name}
                </span>
              ))}
            </div>
          </div>
          {!isHost && !isMember && !hasApplied && (
            <button onClick={handleApply} className="bg-primary text-white px-6 py-2 rounded hover:bg-blue-600">
              Apply to Project
            </button>
          )}
          {hasApplied && !isMember && (
            <div className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded">Application Pending</div>
          )}
        </div>

        {isHost && project.applications.length > 0 && (
          <div className="bg-white p-8 rounded-lg shadow-lg mb-6">
            <h3 className="text-2xl font-bold mb-4">Applications</h3>
            {project.applications.map((app) => (
              <div key={app._id} className="border-b py-4 flex justify-between items-center">
                <div>
                  <p className="font-semibold">{app.user.profile.name}</p>
                  <p className="text-sm text-gray-600">{app.user.username}</p>
                </div>
                <div className="flex gap-2">
                  {app.status === 'Pending' && (
                    <>
                      <button
                        onClick={() => handleApplication(app._id, 'Accepted')}
                        className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
                      >
                        Accept
                      </button>
                      <button
                        onClick={() => handleApplication(app._id, 'Rejected')}
                        className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                      >
                        Reject
                      </button>
                    </>
                  )}
                  {app.status !== 'Pending' && (
                    <span className={`px-4 py-2 rounded ${app.status === 'Accepted' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {app.status}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {isMember && <ProjectWorkspace projectId={id} />}
      </div>
    </div>
  );
};

export default ProjectDetail;
