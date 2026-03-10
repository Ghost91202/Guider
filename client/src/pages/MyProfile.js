import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  FiEdit2, FiPlus, FiTrash2, FiSave, FiX, FiCheckCircle, FiAlertCircle, FiChevronDown, FiChevronUp
} from 'react-icons/fi';

const token = localStorage.getItem('token');

export default function MyProfile() {
  const [profile, setProfile] = useState(null);
  const [completion, setCompletion] = useState(0);
  const [activeTab, setActiveTab] = useState('basic');
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);
  const [expandedSections, setExpandedSections] = useState({});

  // Form states
  const [basicInfo, setBasicInfo] = useState({});
  const [newSkill, setNewSkill] = useState({ skillName: '', proficiencyLevel: 'intermediate', yearsOfExperience: 0 });
  const [newExperience, setNewExperience] = useState({ role: '', company: '', startDate: '', endDate: '', currentlyWorking: false, description: '' });
  const [newEducation, setNewEducation] = useState({ degree: '', institution: '', graduationYear: new Date().getFullYear() });
  const [newProject, setNewProject] = useState({ projectName: '', description: '', technologies: [], repository: '', liveLink: '' });
  const [autoApplySettings, setAutoApplySettings] = useState({});

  // Fetch profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get('/api/candidate-profile/', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setProfile(response.data);
        setBasicInfo(response.data);

        // Get completion
        const completionRes = await axios.get('/api/candidate-profile/completion', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setCompletion(completionRes.data.completion);

        // Get auto-apply settings
        try {
          const settingsRes = await axios.get('/api/auto-apply/settings', {
            headers: { Authorization: `Bearer ${token}` }
          });
          setAutoApplySettings(settingsRes.data.settings);
        } catch (e) {
          // Settings might not exist yet
        }
      } catch (error) {
        showMessage('Error loading profile', 'error');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const showMessage = (text, type = 'success') => {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 3000);
  };

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const saveBasicInfo = async () => {
    try {
      await axios.put('/api/candidate-profile/', basicInfo, {
        headers: { Authorization: `Bearer ${token}` }
      });
      showMessage('Profile updated successfully');
      setProfile({ ...profile, ...basicInfo });

      // Refresh completion
      const completionRes = await axios.get('/api/candidate-profile/completion', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCompletion(completionRes.data.completion);
    } catch (error) {
      showMessage('Error updating profile', 'error');
    }
  };

  const addSkill = async () => {
    if (!newSkill.skillName.trim()) {
      showMessage('Please enter skill name', 'error');
      return;
    }
    try {
      const response = await axios.post('/api/candidate-profile/skills', newSkill, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProfile(response.data.profile);
      setNewSkill({ skillName: '', proficiencyLevel: 'intermediate', yearsOfExperience: 0 });
      showMessage('Skill added successfully');

      // Refresh completion
      const completionRes = await axios.get('/api/candidate-profile/completion', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCompletion(completionRes.data.completion);
    } catch (error) {
      showMessage('Error adding skill', 'error');
    }
  };

  const deleteSkill = async (skillName) => {
    try {
      const response = await axios.delete(`/api/candidate-profile/skills/${skillName}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProfile(response.data.profile);
      showMessage('Skill deleted');

      // Refresh completion
      const completionRes = await axios.get('/api/candidate-profile/completion', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCompletion(completionRes.data.completion);
    } catch (error) {
      showMessage('Error deleting skill', 'error');
    }
  };

  const addExperience = async () => {
    if (!newExperience.role.trim() || !newExperience.company.trim()) {
      showMessage('Please fill in role and company', 'error');
      return;
    }
    try {
      const response = await axios.post('/api/candidate-profile/experience', newExperience, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProfile(response.data.profile);
      setNewExperience({ role: '', company: '', startDate: '', endDate: '', currentlyWorking: false, description: '' });
      showMessage('Experience added successfully');

      const completionRes = await axios.get('/api/candidate-profile/completion', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCompletion(completionRes.data.completion);
    } catch (error) {
      showMessage('Error adding experience', 'error');
    }
  };

  const deleteExperience = async (experienceId) => {
    try {
      const response = await axios.delete(`/api/candidate-profile/experience/${experienceId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProfile(response.data.profile);
      showMessage('Experience deleted');

      const completionRes = await axios.get('/api/candidate-profile/completion', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCompletion(completionRes.data.completion);
    } catch (error) {
      showMessage('Error deleting experience', 'error');
    }
  };

  const addEducation = async () => {
    if (!newEducation.degree.trim() || !newEducation.institution.trim()) {
      showMessage('Please fill in degree and institution', 'error');
      return;
    }
    try {
      const response = await axios.post('/api/candidate-profile/education', newEducation, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProfile(response.data.profile);
      setNewEducation({ degree: '', institution: '', graduationYear: new Date().getFullYear() });
      showMessage('Education added successfully');

      const completionRes = await axios.get('/api/candidate-profile/completion', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCompletion(completionRes.data.completion);
    } catch (error) {
      showMessage('Error adding education', 'error');
    }
  };

  const deleteEducation = async (educationId) => {
    try {
      const response = await axios.delete(`/api/candidate-profile/education/${educationId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProfile(response.data.profile);
      showMessage('Education deleted');

      const completionRes = await axios.get('/api/candidate-profile/completion', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCompletion(completionRes.data.completion);
    } catch (error) {
      showMessage('Error deleting education', 'error');
    }
  };

  const addProject = async () => {
    if (!newProject.projectName.trim()) {
      showMessage('Please fill in project name', 'error');
      return;
    }
    try {
      const response = await axios.post('/api/candidate-profile/projects', newProject, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProfile(response.data.profile);
      setNewProject({ projectName: '', description: '', technologies: [], repository: '', liveLink: '' });
      showMessage('Project added successfully');

      const completionRes = await axios.get('/api/candidate-profile/completion', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCompletion(completionRes.data.completion);
    } catch (error) {
      showMessage('Error adding project', 'error');
    }
  };

  const deleteProject = async (projectId) => {
    try {
      const response = await axios.delete(`/api/candidate-profile/projects/${projectId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProfile(response.data.profile);
      showMessage('Project deleted');

      const completionRes = await axios.get('/api/candidate-profile/completion', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCompletion(completionRes.data.completion);
    } catch (error) {
      showMessage('Error deleting project', 'error');
    }
  };

  const saveAutoApplySettings = async () => {
    try {
      await axios.put('/api/auto-apply/settings', autoApplySettings, {
        headers: { Authorization: `Bearer ${token}` }
      });
      showMessage('Auto-apply settings updated');
    } catch (error) {
      showMessage('Error updating settings', 'error');
    }
  };

  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading profile...</div>;
  }

  if (!profile) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Error loading profile</div>;
  }

  const getCompletionColor = () => {
    if (completion >= 80) return '#10b981';
    if (completion >= 60) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem 1rem' }}>
      {/* Header */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1rem' }}>
          My Profile
        </h1>

        {/* Completion Bar */}
        <div style={{ backgroundColor: '#f3f4f6', borderRadius: '8px', padding: '1.5rem' }}>
          <div style={{ marginBottom: '0.5rem', fontWeight: '600', color: '#374151' }}>
            Profile Completion: {completion}%
          </div>
          <div style={{
            width: '100%',
            height: '10px',
            backgroundColor: '#e5e7eb',
            borderRadius: '4px',
            overflow: 'hidden',
          }}>
            <div style={{
              width: `${completion}%`,
              height: '100%',
              backgroundColor: getCompletionColor(),
              transition: 'width 0.3s',
            }} />
          </div>
          <p style={{ marginTop: '0.5rem', color: '#6b7280', fontSize: '0.9rem' }}>
            {completion === 100
              ? '🎉 Profile complete! You\'re ready for job matching.'
              : `Complete your profile to improve job matching (${100 - completion}% remaining)`}
          </p>
        </div>
      </div>

      {/* Message */}
      {message && (
        <div style={{
          marginBottom: '1rem',
          padding: '1rem',
          backgroundColor: message.type === 'success' ? '#dcfce7' : '#fee2e2',
          color: message.type === 'success' ? '#166534' : '#991b1b',
          borderRadius: '6px',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
        }}>
          {message.type === 'success' ? <FiCheckCircle /> : <FiAlertCircle />}
          {message.text}
        </div>
      )}

      {/* Tabs */}
      <div style={{
        display: 'flex',
        gap: '1rem',
        borderBottom: '2px solid #e5e7eb',
        marginBottom: '2rem',
        overflowX: 'auto',
      }}>
        {['basic', 'skills', 'experience', 'education', 'projects', 'auto-apply'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '1rem',
              border: 'none',
              backgroundColor: 'transparent',
              borderBottom: activeTab === tab ? '3px solid #3b82f6' : 'none',
              color: activeTab === tab ? '#3b82f6' : '#6b7280',
              cursor: 'pointer',
              fontWeight: activeTab === tab ? '600' : '400',
              textTransform: 'capitalize',
              whiteSpace: 'nowrap',
            }}
          >
            {tab === 'auto-apply' ? 'Auto-Apply' : tab}
          </button>
        ))}
      </div>

      {/* TAB: BASIC INFO */}
      {activeTab === 'basic' && (
        <div style={{ display: 'grid', gap: '1.5rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem' }}>
                Full Name
              </label>
              <input
                type="text"
                value={basicInfo.fullName || ''}
                onChange={(e) => setBasicInfo({ ...basicInfo, fullName: e.target.value })}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #e5e7eb',
                  borderRadius: '6px',
                  fontFamily: 'inherit',
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem' }}>
                Email
              </label>
              <input
                type="email"
                value={basicInfo.email || ''}
                onChange={(e) => setBasicInfo({ ...basicInfo, email: e.target.value })}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #e5e7eb',
                  borderRadius: '6px',
                  fontFamily: 'inherit',
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem' }}>
                Phone
              </label>
              <input
                type="tel"
                value={basicInfo.phone || ''}
                onChange={(e) => setBasicInfo({ ...basicInfo, phone: e.target.value })}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #e5e7eb',
                  borderRadius: '6px',
                  fontFamily: 'inherit',
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem' }}>
                Current Role
              </label>
              <input
                type="text"
                value={basicInfo.currentRole || ''}
                onChange={(e) => setBasicInfo({ ...basicInfo, currentRole: e.target.value })}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #e5e7eb',
                  borderRadius: '6px',
                  fontFamily: 'inherit',
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem' }}>
                Years of Experience
              </label>
              <input
                type="number"
                min="0"
                max="70"
                value={basicInfo.yearsOfExperience || 0}
                onChange={(e) => setBasicInfo({ ...basicInfo, yearsOfExperience: parseInt(e.target.value) || 0 })}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #e5e7eb',
                  borderRadius: '6px',
                  fontFamily: 'inherit',
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem' }}>
                Expected Salary (USD)
              </label>
              <input
                type="number"
                min="0"
                value={basicInfo.expectedSalary || 0}
                onChange={(e) => setBasicInfo({ ...basicInfo, expectedSalary: parseInt(e.target.value) || 0 })}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #e5e7eb',
                  borderRadius: '6px',
                  fontFamily: 'inherit',
                }}
              />
            </div>
          </div>

          <button
            onClick={saveBasicInfo}
            style={{
              padding: '10px 20px',
              backgroundColor: '#3b82f6',
              color: '#ffffff',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            <FiSave size={16} />
            Save Changes
          </button>
        </div>
      )}

      {/* TAB: SKILLS */}
      {activeTab === 'skills' && (
        <div style={{ display: 'grid', gap: '2rem' }}>
          {/* Add New Skill */}
          <div style={{ border: '1px solid #e5e7eb', borderRadius: '8px', padding: '1.5rem', backgroundColor: '#f9fafb' }}>
            <h3 style={{ fontWeight: '600', marginBottom: '1rem' }}>Add New Skill</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
              <input
                type="text"
                placeholder="Skill name (e.g., React)"
                value={newSkill.skillName}
                onChange={(e) => setNewSkill({ ...newSkill, skillName: e.target.value })}
                style={{ padding: '10px', border: '1px solid #e5e7eb', borderRadius: '6px', fontFamily: 'inherit' }}
              />

              <select
                value={newSkill.proficiencyLevel}
                onChange={(e) => setNewSkill({ ...newSkill, proficiencyLevel: e.target.value })}
                style={{ padding: '10px', border: '1px solid #e5e7eb', borderRadius: '6px', fontFamily: 'inherit' }}
              >
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
                <option value="expert">Expert</option>
              </select>

              <input
                type="number"
                min="0"
                max="70"
                placeholder="Years of experience"
                value={newSkill.yearsOfExperience}
                onChange={(e) => setNewSkill({ ...newSkill, yearsOfExperience: parseInt(e.target.value) || 0 })}
                style={{ padding: '10px', border: '1px solid #e5e7eb', borderRadius: '6px', fontFamily: 'inherit' }}
              />
            </div>

            <button
              onClick={addSkill}
              style={{
                padding: '10px 20px',
                backgroundColor: '#10b981',
                color: '#ffffff',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              <FiPlus size={16} />
              Add Skill
            </button>
          </div>

          {/* Skills List */}
          <div>
            <h3 style={{ fontWeight: '600', marginBottom: '1rem' }}>Your Skills ({profile.skills?.length || 0})</h3>
            {profile.skills && profile.skills.length > 0 ? (
              <div style={{ display: 'grid', gap: '0.75rem' }}>
                {profile.skills.map((skill) => (
                  <div key={skill.skillName}
                    style={{
                      border: '1px solid #e5e7eb',
                      borderRadius: '6px',
                      padding: '1rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      backgroundColor: '#ffffff',
                      transition: 'box-shadow 0.2s',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)'}
                    onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
                  >
                    <div>
                      <div style={{ fontWeight: '600', color: '#1f2937' }}>{skill.skillName}</div>
                      <div style={{ color: '#6b7280', fontSize: '0.9rem', marginTop: '0.25rem' }}>
                        <span style={{ textTransform: 'capitalize' }}>{skill.proficiencyLevel}</span>
                        {' '} • {skill.yearsOfExperience} {skill.yearsOfExperience === 1 ? 'year' : 'years'}
                      </div>
                    </div>
                    <button
                      onClick={() => deleteSkill(skill.skillName)}
                      style={{
                        padding: '6px 12px',
                        backgroundColor: '#ef4444',
                        color: '#ffffff',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      <FiTrash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ color: '#6b7280', fontStyle: 'italic' }}>No skills added yet. Add your first skill to improve job matching!</p>
            )}
          </div>
        </div>
      )}

      {/* TAB: EXPERIENCE */}
      {activeTab === 'experience' && (
        <div style={{ display: 'grid', gap: '2rem' }}>
          {/* Add New Experience */}
          <div style={{ border: '1px solid #e5e7eb', borderRadius: '8px', padding: '1.5rem', backgroundColor: '#f9fafb' }}>
            <h3 style={{ fontWeight: '600', marginBottom: '1rem' }}>Add Work Experience</h3>
            <div style={{ display: 'grid', gap: '1rem', marginBottom: '1rem' }}>
              <input
                type="text"
                placeholder="Job title (e.g., Senior React Developer)"
                value={newExperience.role}
                onChange={(e) => setNewExperience({ ...newExperience, role: e.target.value })}
                style={{ padding: '10px', border: '1px solid #e5e7eb', borderRadius: '6px', fontFamily: 'inherit' }}
              />

              <input
                type="text"
                placeholder="Company name"
                value={newExperience.company}
                onChange={(e) => setNewExperience({ ...newExperience, company: e.target.value })}
                style={{ padding: '10px', border: '1px solid #e5e7eb', borderRadius: '6px', fontFamily: 'inherit' }}
              />

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.9rem', color: '#6b7280', marginBottom: '0.25rem' }}>Start Date</label>
                  <input
                    type="date"
                    value={newExperience.startDate}
                    onChange={(e) => setNewExperience({ ...newExperience, startDate: e.target.value })}
                    style={{ width: '100%', padding: '10px', border: '1px solid #e5e7eb', borderRadius: '6px', fontFamily: 'inherit' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.9rem', color: '#6b7280', marginBottom: '0.25rem' }}>End Date</label>
                  <input
                    type="date"
                    value={newExperience.endDate}
                    disabled={newExperience.currentlyWorking}
                    onChange={(e) => setNewExperience({ ...newExperience, endDate: e.target.value })}
                    style={{ width: '100%', padding: '10px', border: '1px solid #e5e7eb', borderRadius: '6px', backgroundColor: newExperience.currentlyWorking ? '#f3f4f6' : '#ffffff', fontFamily: 'inherit' }}
                  />
                </div>
              </div>

              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={newExperience.currentlyWorking}
                  onChange={(e) => setNewExperience({ ...newExperience, currentlyWorking: e.target.checked })}
                  style={{ cursor: 'pointer' }}
                />
                <span style={{ color: '#374151' }}>I currently work here</span>
              </label>

              <textarea
                placeholder="Description of your role and achievements (optional)"
                value={newExperience.description}
                onChange={(e) => setNewExperience({ ...newExperience, description: e.target.value })}
                rows="3"
                style={{ padding: '10px', border: '1px solid #e5e7eb', borderRadius: '6px', fontFamily: 'inherit', resize: 'vertical' }}
              />
            </div>

            <button
              onClick={addExperience}
              style={{
                padding: '10px 20px',
                backgroundColor: '#10b981',
                color: '#ffffff',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              <FiPlus size={16} />
              Add Experience
            </button>
          </div>

          {/* Experience List */}
          <div>
            <h3 style={{ fontWeight: '600', marginBottom: '1rem' }}>Your Experience ({profile.workExperience?.length || 0})</h3>
            {profile.workExperience && profile.workExperience.length > 0 ? (
              <div style={{ display: 'grid', gap: '1rem' }}>
                {profile.workExperience.map((exp, idx) => (
                  <div key={idx}
                    style={{
                      border: '1px solid #e5e7eb',
                      borderRadius: '6px',
                      padding: '1.5rem',
                      backgroundColor: '#ffffff',
                    }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                      <div style={{ flex: 1 }}>
                        <h4 style={{ fontWeight: '600', marginBottom: '0.25rem', color: '#1f2937' }}>{exp.role}</h4>
                        <p style={{ color: '#6b7280', marginBottom: '0.5rem' }}>{exp.company}</p>
                        <p style={{ color: '#9ca3af', fontSize: '0.9rem' }}>
                          {new Date(exp.startDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })}
                          {' '} - {' '}
                          {exp.currentlyWorking ? 'Present' : new Date(exp.endDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })}
                        </p>
                      </div>
                      <button
                        onClick={() => deleteExperience(exp._id)}
                        style={{
                          padding: '6px 12px',
                          backgroundColor: '#ef4444',
                          color: '#ffffff',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer',
                        }}
                      >
                        <FiTrash2 size={14} />
                      </button>
                    </div>
                    {exp.description && (
                      <p style={{ color: '#6b7280', marginTop: '1rem', lineHeight: '1.5' }}>{exp.description}</p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ color: '#6b7280', fontStyle: 'italic' }}>No experience added yet. Add your work history to help employers understand your background!</p>
            )}
          </div>
        </div>
      )}

      {/* TAB: EDUCATION */}
      {activeTab === 'education' && (
        <div style={{ display: 'grid', gap: '2rem' }}>
          {/* Add New Education */}
          <div style={{ border: '1px solid #e5e7eb', borderRadius: '8px', padding: '1.5rem', backgroundColor: '#f9fafb' }}>
            <h3 style={{ fontWeight: '600', marginBottom: '1rem' }}>Add Education</h3>
            <div style={{ display: 'grid', gap: '1rem', marginBottom: '1rem' }}>
              <input
                type="text"
                placeholder="Degree (e.g., Bachelor of Science in Computer Science)"
                value={newEducation.degree}
                onChange={(e) => setNewEducation({ ...newEducation, degree: e.target.value })}
                style={{ padding: '10px', border: '1px solid #e5e7eb', borderRadius: '6px', fontFamily: 'inherit' }}
              />

              <input
                type="text"
                placeholder="Institution name"
                value={newEducation.institution}
                onChange={(e) => setNewEducation({ ...newEducation, institution: e.target.value })}
                style={{ padding: '10px', border: '1px solid #e5e7eb', borderRadius: '6px', fontFamily: 'inherit' }}
              />

              <input
                type="number"
                min="1900"
                max={new Date().getFullYear()}
                placeholder="Graduation year"
                value={newEducation.graduationYear}
                onChange={(e) => setNewEducation({ ...newEducation, graduationYear: parseInt(e.target.value) })}
                style={{ padding: '10px', border: '1px solid #e5e7eb', borderRadius: '6px', fontFamily: 'inherit' }}
              />
            </div>

            <button
              onClick={addEducation}
              style={{
                padding: '10px 20px',
                backgroundColor: '#10b981',
                color: '#ffffff',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              <FiPlus size={16} />
              Add Education
            </button>
          </div>

          {/* Education List */}
          <div>
            <h3 style={{ fontWeight: '600', marginBottom: '1rem' }}>Your Education ({profile.education?.length || 0})</h3>
            {profile.education && profile.education.length > 0 ? (
              <div style={{ display: 'grid', gap: '1rem' }}>
                {profile.education.map((edu, idx) => (
                  <div key={idx}
                    style={{
                      border: '1px solid #e5e7eb',
                      borderRadius: '6px',
                      padding: '1.5rem',
                      backgroundColor: '#ffffff',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'start',
                    }}>
                    <div style={{ flex: 1 }}>
                      <h4 style={{ fontWeight: '600', marginBottom: '0.25rem', color: '#1f2937' }}>{edu.degree}</h4>
                      <p style={{ color: '#6b7280', marginBottom: '0.5rem' }}>{edu.institution}</p>
                      <p style={{ color: '#9ca3af', fontSize: '0.9rem' }}>Graduated: {edu.graduationYear}</p>
                    </div>
                    <button
                      onClick={() => deleteEducation(edu._id)}
                      style={{
                        padding: '6px 12px',
                        backgroundColor: '#ef4444',
                        color: '#ffffff',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                      }}
                    >
                      <FiTrash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ color: '#6b7280', fontStyle: 'italic' }}>No education added yet. Add your educational background to complete your profile!</p>
            )}
          </div>
        </div>
      )}

      {/* TAB: PROJECTS */}
      {activeTab === 'projects' && (
        <div style={{ display: 'grid', gap: '2rem' }}>
          {/* Add New Project */}
          <div style={{ border: '1px solid #e5e7eb', borderRadius: '8px', padding: '1.5rem', backgroundColor: '#f9fafb' }}>
            <h3 style={{ fontWeight: '600', marginBottom: '1rem' }}>Add Project</h3>
            <div style={{ display: 'grid', gap: '1rem', marginBottom: '1rem' }}>
              <input
                type="text"
                placeholder="Project name"
                value={newProject.projectName}
                onChange={(e) => setNewProject({ ...newProject, projectName: e.target.value })}
                style={{ padding: '10px', border: '1px solid #e5e7eb', borderRadius: '6px', fontFamily: 'inherit' }}
              />

              <textarea
                placeholder="Project description"
                value={newProject.description}
                onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                rows="3"
                style={{ padding: '10px', border: '1px solid #e5e7eb', borderRadius: '6px', fontFamily: 'inherit', resize: 'vertical' }}
              />

              <input
                type="text"
                placeholder="Technologies used (comma-separated, e.g., React, Node.js, MongoDB)"
                value={newProject.technologies?.join(', ') || ''}
                onChange={(e) => setNewProject({ ...newProject, technologies: e.target.value.split(',').map(t => t.trim()).filter(t => t) })}
                style={{ padding: '10px', border: '1px solid #e5e7eb', borderRadius: '6px', fontFamily: 'inherit' }}
              />

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <input
                  type="url"
                  placeholder="Repository link (optional)"
                  value={newProject.repository}
                  onChange={(e) => setNewProject({ ...newProject, repository: e.target.value })}
                  style={{ padding: '10px', border: '1px solid #e5e7eb', borderRadius: '6px', fontFamily: 'inherit' }}
                />

                <input
                  type="url"
                  placeholder="Live link (optional)"
                  value={newProject.liveLink}
                  onChange={(e) => setNewProject({ ...newProject, liveLink: e.target.value })}
                  style={{ padding: '10px', border: '1px solid #e5e7eb', borderRadius: '6px', fontFamily: 'inherit' }}
                />
              </div>
            </div>

            <button
              onClick={addProject}
              style={{
                padding: '10px 20px',
                backgroundColor: '#10b981',
                color: '#ffffff',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              <FiPlus size={16} />
              Add Project
            </button>
          </div>

          {/* Projects List */}
          <div>
            <h3 style={{ fontWeight: '600', marginBottom: '1rem' }}>Your Projects ({profile.projects?.length || 0})</h3>
            {profile.projects && profile.projects.length > 0 ? (
              <div style={{ display: 'grid', gap: '1rem' }}>
                {profile.projects.map((proj, idx) => (
                  <div key={idx}
                    style={{
                      border: '1px solid #e5e7eb',
                      borderRadius: '6px',
                      padding: '1.5rem',
                      backgroundColor: '#ffffff',
                    }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.75rem' }}>
                      <h4 style={{ fontWeight: '600', color: '#1f2937' }}>{proj.projectName}</h4>
                      <button
                        onClick={() => deleteProject(proj._id)}
                        style={{
                          padding: '6px 12px',
                          backgroundColor: '#ef4444',
                          color: '#ffffff',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer',
                        }}
                      >
                        <FiTrash2 size={14} />
                      </button>
                    </div>
                    <p style={{ color: '#6b7280', marginBottom: '1rem' }}>{proj.description}</p>
                    {proj.technologies && proj.technologies.length > 0 && (
                      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                        {proj.technologies.map((tech) => (
                          <span key={tech}
                            style={{
                              backgroundColor: '#eff6ff',
                              color: '#0369a1',
                              padding: '4px 8px',
                              borderRadius: '4px',
                              fontSize: '0.85rem',
                            }}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                      {proj.repository && (
                        <a href={proj.repository} target="_blank" rel="noopener noreferrer"
                          style={{ color: '#3b82f6', textDecoration: 'none', fontSize: '0.9rem' }}>
                          Repository →
                        </a>
                      )}
                      {proj.liveLink && (
                        <a href={proj.liveLink} target="_blank" rel="noopener noreferrer"
                          style={{ color: '#3b82f6', textDecoration: 'none', fontSize: '0.9rem' }}>
                          Live Demo →
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ color: '#6b7280', fontStyle: 'italic' }}>No projects added yet. Showcase your portfolio with projects you\'ve built!</p>
            )}
          </div>
        </div>
      )}

      {/* TAB: AUTO-APPLY SETTINGS */}
      {activeTab === 'auto-apply' && (
        <div style={{ maxWidth: '600px' }}>
          <div style={{ border: '1px solid #e5e7eb', borderRadius: '8px', padding: '1.5rem', backgroundColor: '#f9fafb' }}>
            <h3 style={{ fontWeight: '600', marginBottom: '0.5rem' }}>Auto-Apply Settings</h3>
            <p style={{ color: '#6b7280', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
              Let Guider automatically apply to jobs that match your qualifications
            </p>

            <div style={{ display: 'grid', gap: '1rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={autoApplySettings.autoApplyEnabled || false}
                  onChange={(e) => setAutoApplySettings({ ...autoApplySettings, autoApplyEnabled: e.target.checked })}
                  style={{ cursor: 'pointer', width: '18px', height: '18px' }}
                />
                <span style={{ fontWeight: '600', color: '#1f2937' }}>Enable auto-apply</span>
              </label>

              <div>
                <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#374151' }}>
                  Match Score Threshold: {autoApplySettings.autoApplyThreshold || 80}%
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="5"
                  value={autoApplySettings.autoApplyThreshold || 80}
                  onChange={(e) => setAutoApplySettings({ ...autoApplySettings, autoApplyThreshold: parseInt(e.target.value) })}
                  disabled={!autoApplySettings.autoApplyEnabled}
                  style={{
                    width: '100%',
                    opacity: autoApplySettings.autoApplyEnabled ? 1 : 0.5,
                    cursor: autoApplySettings.autoApplyEnabled ? 'pointer' : 'not-allowed',
                  }}
                />
                <p style={{ color: '#6b7280', fontSize: '0.9rem', marginTop: '0.5rem' }}>
                  Only apply to jobs with a match score of {autoApplySettings.autoApplyThreshold || 80}% or higher
                </p>
              </div>

              <div>
                <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#374151' }}>
                  Job Categories
                </label>
                <input
                  type="text"
                  placeholder="Comma-separated categories (e.g., Engineering, Design)"
                  value={autoApplySettings.autoApplyCategories?.join(', ') || ''}
                  onChange={(e) => setAutoApplySettings({ ...autoApplySettings, autoApplyCategories: e.target.value.split(',').map(c => c.trim()).filter(c => c) })}
                  disabled={!autoApplySettings.autoApplyEnabled}
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '1px solid #e5e7eb',
                    borderRadius: '6px',
                    opacity: autoApplySettings.autoApplyEnabled ? 1 : 0.5,
                    fontFamily: 'inherit',
                  }}
                />
                <p style={{ color: '#6b7280', fontSize: '0.9rem', marginTop: '0.5rem' }}>
                  Leave blank to apply to jobs in any category
                </p>
              </div>

              <div>
                <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#374151' }}>
                  Exclude Companies
                </label>
                <input
                  type="text"
                  placeholder="Comma-separated company names to exclude"
                  value={autoApplySettings.autoApplyBlacklist?.join(', ') || ''}
                  onChange={(e) => setAutoApplySettings({ ...autoApplySettings, autoApplyBlacklist: e.target.value.split(',').map(c => c.trim()).filter(c => c) })}
                  disabled={!autoApplySettings.autoApplyEnabled}
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '1px solid #e5e7eb',
                    borderRadius: '6px',
                    opacity: autoApplySettings.autoApplyEnabled ? 1 : 0.5,
                    fontFamily: 'inherit',
                  }}
                />
              </div>
            </div>

            <button
              onClick={saveAutoApplySettings}
              style={{
                marginTop: '1.5rem',
                padding: '10px 20px',
                backgroundColor: '#3b82f6',
                color: '#ffffff',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              <FiSave size={16} />
              Save Auto-Apply Settings
            </button>
          </div>

          <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#eff6ff', borderRadius: '6px', borderLeft: '4px solid #0369a1' }}>
            <p style={{ color: '#0c4a6e', margin: 0 }}>
              💡 <strong>Tip:</strong> Complete your profile with skills and experience to get accurate job matches. The more information you provide, the better our matching algorithm works!
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
