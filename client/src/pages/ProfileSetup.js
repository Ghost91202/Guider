import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function ProfileSetup({ onSave }) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const user = React.useMemo(() => JSON.parse(localStorage.getItem('user') || '{}'), []);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const [formData, setFormData] = useState({
    title: '',
    bio: '',
    location: '',
    experience: [],
    education: [],
    skills: [],
    companyName: '',
    companyWebsite: ''
  });

  // Pre-fill form from current profile
  useEffect(() => {
    if (user) {
      setFormData({
        title: user.title || '',
        bio: user.bio || '',
        location: user.location || '',
        experience: user.experience || [],
        education: user.education || [],
        skills: user.skills || [],
        companyName: user.companyName || '',
        companyWebsite: user.companyWebsite || ''
      });
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const addExperience = () => {
    setFormData(prev => ({
      ...prev,
      experience: [...prev.experience, { company: '', position: '', startDate: '', endDate: '', description: '' }]
    }));
  };

  const updateExperience = (idx, field, value) => {
    setFormData(prev => {
      const updated = [...prev.experience];
      updated[idx] = { ...updated[idx], [field]: value };
      return { ...prev, experience: updated };
    });
  };

  const removeExperience = (idx) => {
    setFormData(prev => ({
      ...prev,
      experience: prev.experience.filter((_, i) => i !== idx)
    }));
  };

  const addEducation = () => {
    setFormData(prev => ({
      ...prev,
      education: [...prev.education, { school: '', degree: '', field: '', graduationDate: '' }]
    }));
  };

  const updateEducation = (idx, field, value) => {
    setFormData(prev => {
      const updated = [...prev.education];
      updated[idx] = { ...updated[idx], [field]: value };
      return { ...prev, education: updated };
    });
  };

  const removeEducation = (idx) => {
    setFormData(prev => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== idx)
    }));
  };

  const addSkill = () => {
    const skill = prompt('Enter skill name (e.g., React, Node.js, Python):');
    if (skill && skill.trim()) {
      setFormData(prev => ({
        ...prev,
        skills: [...prev.skills, skill.trim()]
      }));
    }
  };

  const removeSkill = (idx) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== idx)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setErrors({});

    if (!formData.title.trim()) {
      setErrors({ title: 'Professional title is required' });
      return;
    }

    setLoading(true);
    try {
      const formDataToSend = new FormData();
      formDataToSend.append('title', formData.title);
      formDataToSend.append('bio', formData.bio);
      formDataToSend.append('location', formData.location);
      formDataToSend.append('experience', JSON.stringify(formData.experience));
      formDataToSend.append('education', JSON.stringify(formData.education));
      formDataToSend.append('skills', JSON.stringify(formData.skills));

      if (user.role === 'recruiter') {
        formDataToSend.append('companyName', formData.companyName);
        formDataToSend.append('companyWebsite', formData.companyWebsite);
      }

      console.log('Sending profile update...');
      const res = await axios.put('http://localhost:5000/api/profile', formDataToSend, {
        headers: { Authorization: `Bearer ${token}` }
        // DO NOT set Content-Type - let axios handle it for FormData
      });

      console.log('Profile update response:', res.data);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setMessage('✅ Profile updated successfully!');
      
      setTimeout(() => {
        if (onSave) {
          onSave(res.data.user);
        } else {
          navigate('/candidate-dashboard');
        }
      }, 1000);
    } catch (err) {
      console.error('Profile update error:', err);
      const errorMsg = err.response?.data?.message || err.message || 'Failed to update profile';
      setMessage(`❌ ${errorMsg}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">Complete Your Profile</h1>
        <p className="text-slate-600 mb-6">Add your professional details to get started</p>

        {message && (
          <div className={`p-4 rounded-lg mb-6 font-semibold ${
            message.includes('✅') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* BASIC INFO CARD */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold mb-4">Basic Information</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Professional Title *</label>
                <input
                  type="text"
                  name="title"
                  placeholder="e.g., Senior Software Engineer"
                  value={formData.title}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                    errors.title ? 'border-red-500' : 'border-slate-300'
                  }`}
                />
                {errors.title && <p className="text-red-600 text-sm mt-1">{errors.title}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Bio</label>
                <textarea
                  name="bio"
                  placeholder="Tell us about yourself, your interests, and career goals..."
                  value={formData.bio}
                  onChange={handleInputChange}
                  rows="3"
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Location</label>
                <input
                  type="text"
                  name="location"
                  placeholder="e.g., San Francisco, CA"
                  value={formData.location}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
              </div>

              {user.role === 'recruiter' && (
                <>
                  <div>
                    <label className="block text-sm font-medium mb-2">Company Name</label>
                    <input
                      type="text"
                      name="companyName"
                      placeholder="Your company name"
                      value={formData.companyName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Company Website</label>
                    <input
                      type="text"
                      name="companyWebsite"
                      placeholder="https://..."
                      value={formData.companyWebsite}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    />
                  </div>
                </>
              )}
            </div>
          </div>

          {/* EXPERIENCE CARD */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Work Experience</h2>
              <button
                type="button"
                onClick={addExperience}
                className="bg-cyan-500 text-white px-3 py-1 rounded-lg hover:bg-cyan-600 text-sm font-semibold"
              >
                + Add
              </button>
            </div>

            {formData.experience.length === 0 ? (
              <p className="text-slate-500 text-sm">No experience added yet</p>
            ) : (
              <div className="space-y-4">
                {formData.experience.map((exp, idx) => (
                  <div key={idx} className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                    <div className="grid grid-cols-2 gap-3 mb-3">
                      <input
                        type="text"
                        placeholder="Company"
                        value={exp.company}
                        onChange={(e) => updateExperience(idx, 'company', e.target.value)}
                        className="col-span-2 px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      />
                      <input
                        type="text"
                        placeholder="Position"
                        value={exp.position}
                        onChange={(e) => updateExperience(idx, 'position', e.target.value)}
                        className="col-span-2 px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      />
                      <input
                        type="date"
                        placeholder="Start Date"
                        value={exp.startDate}
                        onChange={(e) => updateExperience(idx, 'startDate', e.target.value)}
                        className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      />
                      <input
                        type="date"
                        placeholder="End Date"
                        value={exp.endDate}
                        onChange={(e) => updateExperience(idx, 'endDate', e.target.value)}
                        className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      />
                      <textarea
                        placeholder="Description of your role and accomplishments"
                        value={exp.description}
                        onChange={(e) => updateExperience(idx, 'description', e.target.value)}
                        rows="2"
                        className="col-span-2 px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => removeExperience(idx)}
                      className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 text-sm"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* EDUCATION CARD */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Education</h2>
              <button
                type="button"
                onClick={addEducation}
                className="bg-cyan-500 text-white px-3 py-1 rounded-lg hover:bg-cyan-600 text-sm font-semibold"
              >
                + Add
              </button>
            </div>

            {formData.education.length === 0 ? (
              <p className="text-slate-500 text-sm">No education added yet</p>
            ) : (
              <div className="space-y-4">
                {formData.education.map((edu, idx) => (
                  <div key={idx} className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                    <div className="grid grid-cols-2 gap-3 mb-3">
                      <input
                        type="text"
                        placeholder="School/University"
                        value={edu.school}
                        onChange={(e) => updateEducation(idx, 'school', e.target.value)}
                        className="col-span-2 px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      />
                      <input
                        type="text"
                        placeholder="Degree (e.g., Bachelor of Science)"
                        value={edu.degree}
                        onChange={(e) => updateEducation(idx, 'degree', e.target.value)}
                        className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      />
                      <input
                        type="text"
                        placeholder="Field of Study"
                        value={edu.field}
                        onChange={(e) => updateEducation(idx, 'field', e.target.value)}
                        className="px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      />
                      <input
                        type="date"
                        placeholder="Graduation Date"
                        value={edu.graduationDate}
                        onChange={(e) => updateEducation(idx, 'graduationDate', e.target.value)}
                        className="col-span-2 px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => removeEducation(idx)}
                      className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 text-sm"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* SKILLS CARD */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Skills</h2>
              <button
                type="button"
                onClick={addSkill}
                className="bg-cyan-500 text-white px-3 py-1 rounded-lg hover:bg-cyan-600 text-sm font-semibold"
              >
                + Add
              </button>
            </div>

            {formData.skills.length === 0 ? (
              <p className="text-slate-500 text-sm">No skills added yet</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {formData.skills.map((skill, idx) => (
                  <div
                    key={idx}
                    className="bg-cyan-100 text-cyan-700 px-4 py-2 rounded-full flex items-center gap-2 font-semibold"
                  >
                    <span>{skill}</span>
                    <button
                      type="button"
                      onClick={() => removeSkill(idx)}
                      className="text-cyan-700 hover:text-cyan-900 font-bold text-lg"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ACTION BUTTONS */}
          <div className="flex gap-3">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-cyan-600 text-white py-3 rounded-lg hover:bg-cyan-700 font-bold disabled:opacity-50"
            >
              {loading ? 'Saving...' : 'Save Profile'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="flex-1 bg-slate-300 text-slate-700 py-3 rounded-lg hover:bg-slate-400 font-bold"
            >
              Skip for Now
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProfileSetup;
