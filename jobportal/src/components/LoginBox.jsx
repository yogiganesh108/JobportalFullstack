import React, { useState } from "react";
import "./../assets/css/LoginBox.css";
import { callApi,setSession } from "../api";

function LoginBox({ onClose, onOpenSignUpBox }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleUsernameChange = (e) => setUsername(e.target.value);
  const handlePasswordChange = (e) => setPassword(e.target.value);

  const userLogin = (e) => {
    e.preventDefault();

    const data = JSON.stringify({
      email: username,
      password: password,
    });

    console.log("Request Payload:", data); // Log the request payload

    callApi("POST", "http://localhost:8080/users/signin", data, getResponse)
      .then((response) => {
        console.log("Response:", response); // Log the response
      })
      .catch((error) => {
        console.error("Error:", error); // Log any errors
      });
  };

  const getResponse = (res) => {
    let response = res.split("::");
    if(response[0] === "200")
    {
        alert("Login Successful");
        setSession("csrid",response[1],1);
        window.location.replace("/dashboard");
       
    }
    else{
        alert("Login Failed");
    }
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
      {/* <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
          flexDirection: "row",
          background: "white",
          height: "40px",
          borderRadius: "10px",
          gap: "20px",
          marginBottom: "20px",
        }}
      >
        <div>
          <button
            style={{
              border: "none",
              background: "blue",
              color: "white",
              cursor: "pointer",
              width: "50%",
              height: "40px",
              borderRadius: "30px",
            }}
          >
            Login
          </button>
          <button
            style={{
              border: "none",
              background: "white",
              color: "blue",
              cursor: "pointer",
              width: "50%",
              height: "40px",
              borderRadius: "30px",
            }}
            onClick={onOpenSignUpBox}
          >
            SignUp
          </button>
        </div>
      </div> */}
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
          style={{
            border: "none",
            background: "blue",
            color: "white",
            cursor: "pointer",
            width: "50%",
            height: "40px",
            borderRadius: "30px",
            fontWeight: "bold",
          }}
         
        >
          Login
        </button>
        <button
          className="login-signup-button"
          onClick={onOpenSignUpBox}
        >
          Sign Up
        </button>
      </div>
      <form onSubmit={userLogin}>
        <div>
          <label htmlFor="username">Username:</label>
          <input
            type="text"
            placeholder="Enter Username"
            id="username"
            name="username"
            value={username}
            onChange={handleUsernameChange}
            required
          />
        </div>
        <div>
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            placeholder="Enter Password"
            id="password"
            name="password"
            value={password}
            onChange={handlePasswordChange}
            required
          />
          <p style={{ paddingLeft: "170px", marginTop: 0 }}>forgot password?</p>
        </div>
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default LoginBox;