import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { authAPI } from '../services/api';

const VerifyEmail = () => {
  const { token } = useParams();
  const [status, setStatus] = useState('verifying');
  const [message, setMessage] = useState('');

  useEffect(() => {
    verifyEmail();
  }, [token]);

  const verifyEmail = async () => {
    try {
      const { data } = await authAPI.verifyEmail(token);
      setStatus('success');
      setMessage(data.message);
    } catch (error) {
      setStatus('error');
      setMessage(error.response?.data?.message || 'Verification failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-lg text-center">
        <h2 className="text-3xl font-bold mb-6">Email Verification</h2>
        
        {status === 'verifying' && (
          <div className="text-gray-600">Verifying your email...</div>
        )}

        {status === 'success' && (
          <div>
            <div className="bg-green-100 text-green-700 p-4 rounded mb-4">{message}</div>
            <Link to="/login" className="text-primary hover:underline">Go to Login</Link>
          </div>
        )}

        {status === 'error' && (
          <div>
            <div className="bg-red-100 text-red-700 p-4 rounded mb-4">{message}</div>
            <Link to="/signup" className="text-primary hover:underline">Back to Signup</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default VerifyEmail;
