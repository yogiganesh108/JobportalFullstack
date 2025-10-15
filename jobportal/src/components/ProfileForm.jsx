import React, { useState, useEffect } from 'react';
// import { useLocation } from 'react-router-dom';
// import { useParams } from 'react-router-dom';
import { callApi, getSession } from "../api";

const ProfileForm = () => {
  // const location = useLocation();
  // const { userId } = useParams();
  const [userId, setUserId] = useState(null);
  const [loading, setLoading] = useState(true);
  const session = getSession("csrid");

  // Separate saving states for each section
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingEducation, setSavingEducation] = useState(false);
  const [savingExperience, setSavingExperience] = useState(false);
  const [savingSkills, setSavingSkills] = useState(false);
  
  const [uploadingResume, setUploadingResume] = useState(false);

   useEffect(() => {
      if (session) {
        const fetchUserId = async () => {
          const data = JSON.stringify({ csrid: session });
          try {
            await callApi("POST", "http://localhost:8080/users/getUserId", data, (response) => {
              setUserId(response);
              // setUserIdLoaded(true);
            });
          } catch (error) {
            console.error("Error fetching User ID:", error);
            setUserId("Error Fetching User ID");
            // setUserIdLoaded(true);
          }
        };
        fetchUserId();
      } else {
        // setUserIdLoaded(true);
      }
    }, [session]);
  

  // Profile state
  const [profile, setProfile] = useState({
    bio: '',
    phone: '',
    location: '',
    resume_url: ''
  });

  // Education state
  const [education, setEducation] = useState([
    { degree: '', institution: '', start_year: '', end_year: '', grade: '' }
  ]);

  // Experience state
  const [experience, setExperience] = useState([
    { company_name: '', job_title: '', start_date: '', end_date: '', description: '' }
  ]);

  // Skills state
  const [availableSkills, setAvailableSkills] = useState([]);
  const [selectedSkills, setSelectedSkills] = useState([]);

  // Load initial data
  useEffect(() => {
    loadProfileData();
  }, [userId]);

  const loadProfileData = async () => {
    setLoading(true);
    try {
      await Promise.all([
        loadProfile(),
        loadEducation(),
        loadExperience(),
        loadSkills(),
        loadUserSkills()
      ]);
    } catch (error) {
      console.error('Error loading profile data:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadProfile = async () => {
    const response = await fetch(`http://localhost:8080/profile/${userId}`);
    if (response.ok) {
      const data = await response.json();
      setProfile(data);
    }
  };

  const loadEducation = async () => {
    const response = await fetch(`http://localhost:8080/education/${userId}`);
    if (response.ok) {
      const data = await response.json();
      setEducation(data.length > 0 ? data : [{ degree: '', institution: '', start_year: '', end_year: '', grade: '' }]);
    }
  };

  const loadExperience = async () => {
    const response = await fetch(`http://localhost:8080/experience/${userId}`);
    if (response.ok) {
      const data = await response.json();
      setExperience(data.length > 0 ? data : [{ company_name: '', job_title: '', start_date: '', end_date: '', description: '' }]);
    }
  };

  const loadSkills = async () => {
    const response = await fetch('http://localhost:8080/skills');
    if (response.ok) {
      const data = await response.json();
      setAvailableSkills(data);
    }
  };

  // Corrected the endpoint URL to match a likely backend endpoint.
  const loadUserSkills = async () => {
    const response = await fetch(`http://localhost:8080/skills/user/${userId}`);
    if (response.ok) {
      const data = await response.json();
      setSelectedSkills(data.map(skill => skill.id));
    }
  };

  // Profile handlers
  const handleProfileChange = (field, value) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const handleResumeUpload = async (file) => {
    if (!file) return;
    
    setUploadingResume(true);
    const formData = new FormData();
    formData.append('resume', file);
    formData.append('userId', userId);

    try {
      const response = await fetch('http://localhost:8080/upload-resume', {
        method: 'POST',
        body: formData
      });
      
      if (response.ok) {
        const data = await response.json();
        setProfile(prev => ({ ...prev, resume_url: data.resume_url }));
        // Provide user feedback
        alert('Resume uploaded successfully!');
      } else {
        alert('Failed to upload resume.');
      }
    } catch (error) {
      console.error('Error uploading resume:', error);
      alert('Error uploading resume.');
    } finally {
      setUploadingResume(false);
    }
  };

  // Education handlers
  const addEducation = () => {
    setEducation(prev => [...prev, { degree: '', institution: '', start_year: '', end_year: '', grade: '' }]);
  };

  const removeEducation = (index) => {
    setEducation(prev => prev.filter((_, i) => i !== index));
  };

  const handleEducationChange = (index, field, value) => {
    setEducation(prev => prev.map((item, i) => 
      i === index ? { ...item, [field]: value } : item
    ));
  };

  // Experience handlers
  const addExperience = () => {
    setExperience(prev => [...prev, { company_name: '', job_title: '', start_date: '', end_date: '', description: '' }]);
  };

  const removeExperience = (index) => {
    setExperience(prev => prev.filter((_, i) => i !== index));
  };

  const handleExperienceChange = (index, field, value) => {
    setExperience(prev => prev.map((item, i) => 
      i === index ? { ...item, [field]: value } : item
    ));
  };

  // Skills handlers
  const handleSkillToggle = (skillId) => {
    setSelectedSkills(prev => 
      prev.includes(skillId) 
        ? prev.filter(id => id !== skillId)
        : [...prev, skillId]
    );
  };
  
  // New individual save handlers
  const handleSaveProfile = async () => {
    setSavingProfile(true);
    try {
      const response = await fetch(`http://localhost:8080/profile/${userId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile)
      });
      if (response.ok) {
        alert('Profile saved successfully!');
      } else {
        alert('Failed to save profile. Please try again.');
      }
    } catch (error) {
      console.error('Error saving profile:', error);
      alert('Error saving profile. Please try again.');
    } finally {
      setSavingProfile(false);
    }
  };

  const handleSaveEducation = async () => {
    setSavingEducation(true);
    try {
      const response = await fetch(`http://localhost:8080/education/${userId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(education)
      });
      if (response.ok) {
        alert('Education saved successfully!');
      } else {
        alert('Failed to save education. Please try again.');
      }
    } catch (error) {
      console.error('Error saving education:', error);
      alert('Error saving education. Please try again.');
    } finally {
      setSavingEducation(false);
    }
  };

  const handleSaveExperience = async () => {
    setSavingExperience(true);
    try {
      const response = await fetch(`http://localhost:8080/experience/${userId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(experience)
      });
      if (response.ok) {
        alert('Experience saved successfully!');
      } else {
        alert('Failed to save experience. Please try again.');
      }
    } catch (error) {
      console.error('Error saving experience:', error);
      alert('Error saving experience. Please try again.');
    } finally {
      setSavingExperience(false);
    }
  };

  const handleSaveSkills = async () => {
    setSavingSkills(true);
    try {
      // Corrected API endpoint to a more conventional structure
      const response = await fetch(`http://localhost:8080/skills/users/${userId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(selectedSkills)
        
      });
      if (response.ok) {
        alert('Skills saved successfully!');
      } else {
        alert('Failed to save skills. Please try again.');
      }
    } catch (error) {
      console.error('Error saving skills:', error);
      alert('Error saving skills. Please try again.');
    } finally {
      setSavingSkills(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-gray-50 overflow-y-auto">
      <div className="py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-8">Edit Profile</h1>

            {/* Profile Section */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-800">Profile Information</h2>
                <button
                  onClick={handleSaveProfile}
                  disabled={savingProfile}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {savingProfile ? 'Saving...' : 'Save Profile'}
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                  <input
                    type="tel"
                    value={profile.phone}
                    onChange={(e) => handleProfileChange('phone', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                  <input
                    type="text"
                    value={profile.location}
                    onChange={(e) => handleProfileChange('location', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
                <textarea
                  value={profile.bio}
                  onChange={(e) => handleProfileChange('bio', e.target.value)}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Resume</label>
                <div className="flex items-center gap-4">
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => handleResumeUpload(e.target.files[0])}
                    className="flex-1"
                    disabled={uploadingResume}
                  />
                  {uploadingResume && <span className="text-blue-600">Uploading...</span>}
                  {profile.resume_url && (
                    <a
                      href={profile.resume_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800"
                    >
                      View Current Resume
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Education Section */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-800">Education</h2>
                <div className="flex gap-2">
                  <button
                    onClick={addEducation}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    Add
                  </button>
                  <button
                    onClick={handleSaveEducation}
                    disabled={savingEducation}
                    className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {savingEducation ? 'Saving...' : 'Save'}
                  </button>
                </div>
              </div>
              {education.map((edu, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4 mb-4">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-medium text-gray-800">Education {index + 1}</h3>
                    {education.length > 1 && (
                      <button
                        onClick={() => removeEducation(index)}
                        className="text-red-600 hover:text-red-800"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Degree"
                      value={edu.degree}
                      onChange={(e) => handleEducationChange(index, 'degree', e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                      type="text"
                      placeholder="Institution"
                      value={edu.institution}
                      onChange={(e) => handleEducationChange(index, 'institution', e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                      type="number"
                      placeholder="Start Year"
                      value={edu.start_year}
                      onChange={(e) => handleEducationChange(index, 'start_year', e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                      type="number"
                      placeholder="End Year"
                      value={edu.end_year}
                      onChange={(e) => handleEducationChange(index, 'end_year', e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Grade/GPA"
                    value={edu.grade}
                    onChange={(e) => handleEducationChange(index, 'grade', e.target.value)}
                    className="w-full mt-4 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              ))}
            </div>

            {/* Experience Section */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-800">Experience</h2>
                <div className="flex gap-2">
                  <button
                    onClick={addExperience}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    Add
                  </button>
                  <button
                    onClick={handleSaveExperience}
                    disabled={savingExperience}
                    className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {savingExperience ? 'Saving...' : 'Save'}
                  </button>
                </div>
              </div>
              {experience.map((exp, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4 mb-4">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-medium text-gray-800">Experience {index + 1}</h3>
                    {experience.length > 1 && (
                      <button
                        onClick={() => removeExperience(index)}
                        className="text-red-600 hover:text-red-800"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <input
                      type="text"
                      placeholder="Company Name"
                      value={exp.company_name}
                      onChange={(e) => handleExperienceChange(index, 'company_name', e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                      type="text"
                      placeholder="Job Title"
                      value={exp.job_title}
                      onChange={(e) => handleExperienceChange(index, 'job_title', e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                      type="date"
                      placeholder="Start Date"
                      value={exp.start_date}
                      onChange={(e) => handleExperienceChange(index, 'start_date', e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                      type="date"
                      placeholder="End Date"
                      value={exp.end_date}
                      onChange={(e) => handleExperienceChange(index, 'end_date', e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <textarea
                    placeholder="Job Description"
                    value={exp.description}
                    onChange={(e) => handleExperienceChange(index, 'description', e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              ))}
            </div>

            {/* Skills Section */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-800">Skills</h2>
                <button
                  onClick={handleSaveSkills}
                  disabled={savingSkills}
                  className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {savingSkills ? 'Saving...' : 'Save Skills'}
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {availableSkills.map((skill) => (
                  <label key={skill.id} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedSkills.includes(skill.id)}
                      onChange={() => handleSkillToggle(skill.id)}
                      className="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                    />
                    <span className="text-sm text-gray-700">{skill.name}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileForm;
