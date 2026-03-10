import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || '{}'));

  // fetch latest user profile on mount
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;
    axios
      .get('http://localhost:5000/api/profile/me', {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => {
        setUser(res.data);
        localStorage.setItem('user', JSON.stringify(res.data));
      })
      .catch(err => {
        console.error('Failed to fetch profile', err.response?.data || err.message);
      });
  }, []);

  const renderJobSeeker = () => (
    <>
      {user.title && <p><strong>Title:</strong> {user.title}</p>}
      {user.bio && <p><strong>Bio:</strong> {user.bio}</p>}
      {user.location && <p><strong>Location:</strong> {user.location}</p>}
      {user.skills && user.skills.length > 0 && (
        <p><strong>Skills:</strong> {user.skills.join(', ')}</p>
      )}
      {user.experience && user.experience.length > 0 && (
        <div>
          <strong>Experience:</strong>
          <ul className="list-disc list-inside">
            {user.experience.map((exp, i) => (
              <li key={i}>
                {exp.position} at {exp.company} ({new Date(exp.startDate).toLocaleDateString()} - {exp.endDate ? new Date(exp.endDate).toLocaleDateString() : 'Present'})
                {exp.description && <div className="ml-4 text-sm">{exp.description}</div>}
              </li>
            ))}
          </ul>
        </div>
      )}
      {user.education && user.education.length > 0 && (
        <div>
          <strong>Education:</strong>
          <ul className="list-disc list-inside">
            {user.education.map((edu, i) => (
              <li key={i}>
                {edu.degree} in {edu.field} from {edu.school} ({edu.graduationDate ? new Date(edu.graduationDate).toLocaleDateString() : 'N/A'})
              </li>
            ))}
          </ul>
        </div>
      )}
      {user.resume && (
        <p>
          <strong>Resume:</strong>{' '}
          <a href={user.resume} target="_blank" rel="noopener noreferrer" className="text-cyan-500 hover:underline">
            Download
          </a>
        </p>
      )}
      {user.profilePicture && (
        <div>
          <strong>Picture:</strong>
          <br />
          <img src={user.profilePicture} alt="Profile" className="w-32 h-32 object-cover rounded-full" />
        </div>
      )}
    </>
  );

  const renderRecruiter = () => (
    <>
      {user.companyName && <p><strong>Company:</strong> {user.companyName}</p>}
      {user.companyWebsite && (
        <p><strong>Website:</strong> <a href={user.companyWebsite} target="_blank" rel="noopener noreferrer" className="text-cyan-500 hover:underline">{user.companyWebsite}</a></p>
      )}
      <p><strong>Jobs Posted:</strong> {user.jobsPosted || 0}</p>
      <Link to="/recruiter" className="mt-4 inline-block bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
        Go to Recruiter Dashboard
      </Link>
    </>
  );

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">My Profile</h1>
      <div className="space-y-4">
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Phone:</strong> {user.phone}</p>
        <p><strong>Role:</strong> {user.role}</p>
        {user.role === 'jobseeker' ? renderJobSeeker() : null}
        {user.role === 'recruiter' ? renderRecruiter() : null}
      </div>
      <button
        onClick={() => navigate('/candidate-dashboard')}
        className="mt-6 bg-cyan-500 text-white px-4 py-2 rounded hover:bg-cyan-600"
      >
        Edit Profile
      </button>
    </div>
  );
}

export default Profile;
