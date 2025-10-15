import React from "react";
import "./../assets/css/MainPage.css";

function MainPage({ onOpenLoginBox }) {
  return (
    <>
      <div className="container">
        <header className="header">
          <div className="logo-project">
            <img src="/ICONS/logo.png" alt="logo" />
            <h3>
              <span style={{ color: "blue" }}>Job</span> Portal
            </h3>
          </div>
          <div className="logo-project">
            <button className="link" onClick={onOpenLoginBox}>
              <p>SignIn</p>
              <img className="sign-in-logo" src="/ICONS/user.png" alt="user" />
            </button>
          </div>
        </header>
        <main className="main-content">
          <div>
            <p style={{ color: "green", fontWeight: "bold" }}>
              INDIA's #1 JOB PORTAL
            </p>
          </div>
          <div>
            <h1 style={{ marginTop: "0px" }}>Your job search ends here</h1>
          </div>
          <div>
            <p>Discover career opportunities</p>
          </div>
          <div>
            <input
              className="input-with-icon"
              type="text"
              placeholder="search for job"
            />
            <input
              className="input-with-icon-location"
              type="text"
              placeholder="Location"
            />
            <button className="button">Search jobs</button>
          </div>
        </main>
        <footer className="footer">
          <div className="social-media">
            <div className="*:flex justify-between items-center pt-2 pb-2">
              <p>Copyright @2024, All rights reserved</p>
            </div>
            <div className="flex justify-center items-center gap-2">
              <img src="/ICONS/facebook.png" alt="facebook" />
              <img src="/ICONS/twitter.png" alt="twitter" />
              <img src="/ICONS/linkedin.png" alt="linkedin" />
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}

export default MainPage;
