import React, { useState } from "react";
import "./../assets/css/LoginBox.css";
import { callApi } from "../api";

function SignUpBox({ onClose, onOpenLoginBox }) {
  // State variables to store input values
  const [fullName, setFullName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");

  // Handle input changes
  const handleFullNameChange = (e) => setFullName(e.target.value);
  const handlePasswordChange = (e) => setPassword(e.target.value);
  const handleConfirmPasswordChange = (e) => setConfirmPassword(e.target.value);
  const handleEmailChange = (e) => setEmail(e.target.value);
  const handleRoleChange = (e) => setRole(e.target.value);

  // Handle form submission
  const userRegistration = (e) => {
    e.preventDefault();

    // Check if passwords match
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const data = JSON.stringify({
      fullname: fullName,
      email: email,
      role: role,
      password: password,
    });

    console.log("Request Payload:", data); // Log the request payload

    callApi("POST", "http://localhost:8080/users/insert", data, getResponse)
      .then((response) => {
        console.log("Response:", response); // Log the response
      })
      .catch((error) => {
        console.error("Error:", error); // Log any errors
      });
  };

  const getResponse = (res) => {
    alert(res);
  };

  return (
    <div className="login-box">
      <div className="close-button-container">
        <button className="close-button" onClick={onClose}>
          <img
            src="/ICONS/close.png"
            style={{ width: "20px", height: "20px" }}
            alt="Close"
          />
        </button>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
          flexDirection: "row",
          background: "white",
          height: "40px",
          borderRadius: "10px",
          gap: "10px",
          marginBottom: "20px",
        }}
      >
        <button
         className="login-button"
          onClick={onOpenLoginBox}
        >
          Login
        </button>
        <button className="signup-button">
          Sign Up
        </button>
      </div>
      <form onSubmit={userRegistration}>
        <div>
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            placeholder="Enter Name"
            id="name"
            name="name"
            value={fullName}
            onChange={handleFullNameChange}
            required
          />
        </div>
        <div>
          <label htmlFor="email">E-Mail:</label>
          <input
            type="email"
            placeholder="Enter E-Mail"
            id="email"
            name="email"
            value={email}
            onChange={handleEmailChange}
            required
          />
        </div>
        <div>
          <label htmlFor="Role" style={{ fontSize: "17px", paddingBottom: "10px" }}>
            Role:
          </label>
          <select id="Role" name="Role" value={role} onChange={handleRoleChange}>
            <option value="0">Select</option>
            <option value="1">Admin</option>
            <option value="2">Job Seeker</option>
            <option value="3">Employer</option>
          </select>
        </div>
        <div>
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            placeholder="Enter Password"
            id="regpassword"
            name="password"
            value={password}
            onChange={handlePasswordChange}
            required
          />
        </div>
        <div>
          <label htmlFor="confirmpassword">Confirm Password:</label>
          <input
            type="password"
            placeholder="ReEnter Password"
            id="confirmpassword"
            name="confirmpassword"
            value={confirmPassword}
            onChange={handleConfirmPasswordChange}
            required
          />
        </div>
        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
}

export default SignUpBox;