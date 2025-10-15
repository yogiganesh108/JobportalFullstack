import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { callApi, getSession } from "../api";


function Profile() {
  const navigate = useNavigate();
  const session = getSession("csrid");
  const [userId, setUserId] = useState(null);
  const [userName, setUserName] = useState("");
  const [userIdLoaded, setUserIdLoaded] = useState(false);

  // This useEffect will be for getting the user ID from the session, if it's not in the URL
  useEffect(() => {
    if (session) {
      const fetchUserId = async () => {
        const data = JSON.stringify({ csrid: session });
        try {
          await callApi("POST", "http://localhost:8080/users/getUserId", data, (response) => {
            setUserId(response);
            setUserIdLoaded(true);
          });
        } catch (error) {
          console.error("Error fetching User ID:", error);
          setUserId("Error Fetching User ID");
          setUserIdLoaded(true);
        }
      };
      fetchUserId();
    } else {
      setUserIdLoaded(true);
    }
  }, [session]);

  useEffect(() => {
    const fetchUserName = async () => {
      const data = JSON.stringify({ csrid: session });
      try {
        await callApi("POST", "http://localhost:8080/users/getfullname", data, (response) => {
          setUserName(response);
        });
      } catch (error) {
        console.error("Error fetching User Name:", error);
        setUserName("Error Fetching Name");
      }
    };
    if (session) {
      fetchUserName();
    }
  }, [session]);

  const [userProfile, setUserProfile] = useState({
    name: "",
    role: "",
    email: "",
    phone: "",
    location: "",
    bio: "",
    initials: ""
  });

  const [education, setEducation] = useState([]);
  const [experience, setExperience] = useState([]);
  const [skills, setSkills] = useState([]);
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (userIdLoaded && userId && userId !== "Error Fetching User ID") {
      loadUserData();
    } else if (userIdLoaded) {
      setLoading(false);
    }
  }, [userId, userIdLoaded]);

  const loadUserData = async () => {
    setLoading(true);
    try {
      await Promise.all([
        loadProfile(),
        loadEducation(),
        loadExperience(),
        loadUserSkills(),
        fetchAppliedJobs()
      ]);
    } catch (error) {
      console.error('Error loading user data:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadProfile = async () => {
    try {
      const response = await fetch(`http://localhost:8080/profiles/${userId}`);
      if (response.ok) {
        const text = await response.text();
        if (text && text.trim() !== '') {
          try {
            const data = JSON.parse(text);
            setUserProfile(prev => ({
              ...prev,
              phone: data.phone || "",
              location: data.location || "",
              bio: data.bio || "",
              resume_url: data.resumeUrl || "",
              name: data.name || userName || "John Doe",
              role: data.role || "Software Developer",
              email: data.email || (data.user && data.user.email) || "user@email.com",
              initials: data.initials || (userName ? userName.charAt(0).toUpperCase() : "JD")
            }));
          } catch (jsonError) {
            console.error('JSON Parse Error for profile:', jsonError);
          }
        }
      }
    } catch (error) {
      console.error('Error loading profile:', error);
    }
  };

  const loadEducation = async () => {
    try {
      const response = await fetch(`http://localhost:8080/education/${userId}`);
      if (response.ok) {
        const data = await response.json();
        setEducation(data.length > 0 ? data : []);
      }
    } catch (error) {
      console.error('Error loading education:', error);
      setEducation([]);
    }
  };

  const loadExperience = async () => {
    try {
      const response = await fetch(`http://localhost:8080/experience/${userId}`);
      if (response.ok) {
        const data = await response.json();
        setExperience(data.length > 0 ? data : []);
      }
    } catch (error) {
      console.error('Error loading experience:', error);
      setExperience([]);
    }
  };

  const loadUserSkills = async () => {
    try {
      const response = await fetch(`http://localhost:8080/skills/user/${userId}`);
      if (response.ok) {
        const data = await response.json();
        setSkills(data.filter(skill => skill.name));
      }
    } catch (error) {
      console.error('Error loading skills:', error);
      setSkills([]);
    }
  };

  const fetchAppliedJobs = async () => {
    try {
      const mockJobs = [
        { id: 1, title: "Frontend Developer", company: "Tech Corp", appliedDate: "2024-01-15", status: "Under Review", salary: "$80,000 - $100,000" },
        { id: 2, title: "Full Stack Developer", company: "StartupXYZ", appliedDate: "2024-01-12", status: "Interview Scheduled", salary: "$90,000 - $120,000" },
        { id: 3, title: "React Developer", company: "Digital Solutions", appliedDate: "2024-01-10", status: "Applied", salary: "$75,000 - $95,000" }
      ];
      setAppliedJobs(mockJobs);
    } catch (error) {
      console.error('Error loading applied jobs:', error);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Under Review": return "bg-yellow-100 text-yellow-800";
      case "Interview Scheduled": return "bg-green-100 text-green-800";
      case "Applied": return "bg-blue-100 text-blue-800";
      case "Rejected": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  if (!userIdLoaded || loading) {
    return (
      <div className="h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">
            {!userIdLoaded ? "Fetching user information..." : "Loading profile data..."}
          </p>
        </div>
      </div>
    );
  }

  if (userId === "Error Fetching User ID" || !userId) {
    return (
      <div className="h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 text-lg mb-4">
            {userId === null ? "User ID not found in URL - please check your routing" : "Error loading user information"}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="h-screen bg-gray-50 overflow-y-auto">
        <div className="py-8 px-4">
          <div className="max-w-4xl mx-auto">
            {/* Profile Header */}
            <div className="bg-white rounded-xl shadow-lg p-8 mb-6 flex-shrink-0">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                {/* Profile Picture */}
                <div className="flex-shrink-0">
                  <div className="w-32 h-32 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white text-3xl font-bold">
                    {userProfile.initials}
                  </div>
                </div>
                
                {/* Basic Info */}
                <div className="flex-1 text-center md:text-left min-w-0">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                    <div>
                      <h1 className="text-3xl font-bold text-gray-800 mb-2">{userProfile.name}</h1>
                      <p className="text-xl text-blue-600 mb-4">{userProfile.role}</p>
                      {userProfile.bio && (
                        <p className="text-gray-600 mb-4">{userProfile.bio}</p>
                      )}
                    </div>
                    <button
                      onClick={() => navigate(`/dashboard/profile-form`)}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200 font-medium text-sm self-start"
                    >
                      Edit Profile
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-600">
                    {userProfile.email && (
                      <div className="flex items-center justify-center md:justify-start gap-2">
                        <span className="font-medium">📧</span>
                        <span>{userProfile.email}</span>
                      </div>
                    )}
                    {userProfile.phone && (
                      <div className="flex items-center justify-center md:justify-start gap-2">
                        <span className="font-medium">📱</span>
                        <span>{userProfile.phone}</span>
                      </div>
                    )}
                    {userProfile.location && (
                      <div className="flex items-center justify-center md:justify-start gap-2">
                        <span className="font-medium">📍</span>
                        <span>{userProfile.location}</span>
                      </div>
                    )}
                    <div className="flex items-center justify-center md:justify-start gap-2">
                      <span className="font-medium">💼</span>
                      <span>{experience.length > 0 ? `${experience.length} experience(s)` : "No experience added"}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Sections */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              {/* Education Section */}
              {education.length > 0 && (
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h2 className="text-xl font-bold text-gray-800 mb-4">Education</h2>
                  <div className="space-y-3">
                    {education.map((edu, index) => (
                      <div key={index} className="border-l-4 border-blue-500 pl-4">
                        <h3 className="font-semibold text-gray-800">{edu.degree}</h3>
                        <p className="text-blue-600">{edu.institution}</p>
                        <p className="text-gray-600 text-sm mb-2">{edu.start_year} - {edu.end_year}</p>
                        {edu.grade && <p className="text-gray-600 text-sm">Grade: {edu.grade}</p>}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Skills Section */}
              {skills.length > 0 && (
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h2 className="text-xl font-bold text-gray-800 mb-4">Skills</h2>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill, index) => (
                      <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Experience Section */}
            {experience.length > 0 && (
              <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Experience</h2>
                <div className="space-y-4">
                  {experience.map((exp, index) => (
                    <div key={index} className="border-l-4 border-green-500 pl-4">
                      <h3 className="font-semibold text-gray-800">{exp.job_title}</h3>
                      <p className="text-blue-600 font-medium">{exp.company_name}</p>
                      <p className="text-gray-600 text-sm">{exp.start_date} - {exp.end_date}</p>
                      {exp.description && <p className="text-gray-600 mt-2">{exp.description}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Jobs Applied Section */}
            <div className="bg-white rounded-xl shadow-lg p-6 flex-shrink-0">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Jobs Applied</h2>
                <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-semibold">
                  Total: {appliedJobs.length} Applications
                </div>
              </div>

              {loading ? (
                <div className="flex justify-center items-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                </div>
              ) : appliedJobs.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-500 text-lg">No job applications yet</p>
                  <p className="text-gray-400 mt-2">Start applying to see your applications here</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {appliedJobs.map((job) => (
                    <div key={job.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-800 mb-1">{job.title}</h3>
                          <p className="text-blue-600 font-medium mb-2">{job.company}</p>
                          <p className="text-gray-600 text-sm mb-2">Applied on: {new Date(job.appliedDate).toLocaleDateString()}</p>
                          <p className="text-gray-700 font-medium">{job.salary}</p>
                        </div>
                        <div className="flex flex-col items-start md:items-end gap-2">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(job.status)}`}>
                            {job.status}
                          </span>
                          <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                            View Details
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
} 

export default Profile;
