import React, { useState, useEffect } from "react";
import { FaSignOutAlt } from "react-icons/fa";
import { Link, Outlet } from "react-router-dom";
import "./../assets/css/Dashboard.css";
import { callApi, getSession } from "../api";

function Dashboard() {
  const session = getSession("csrid");
  const [userName, setUserName] = useState("Loading...");
  const [menus, setMenus] = useState([]);

  useEffect(() => {
    const fetchUserName = async () => {
      const data = JSON.stringify({ csrid: session });
      try {
        await callApi("POST", "http://localhost:8080/users/getfullname", data, (response) => {
          setUserName(response);
        });
      } catch (error) {
        console.error("Error:", error);
        setUserName("Error Fetching Name");
      }
    };
    fetchUserName();
  }, [session]);

  useEffect(() => {
    const fetchMenus = async () => {
      const csr = getSession("csrid");
      const data = JSON.stringify({ csrid: csr });
      try {
        await callApi("POST", "http://localhost:8080/menus/getmenusbyrole", data, (response) => {
          if (typeof response === "string") {
            response = JSON.parse(response);
          }
          if (Array.isArray(response)) {
            setMenus(response);
          } else {
            console.error("Invalid response format:", response);
            setMenus([]);
          }
        });
      } catch (error) {
        console.error("Error fetching menus:", error);
        setMenus([]);
      }
    };
    fetchMenus();
  }, []);

  return (
    <div className="dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <div className="logo-project">
          <img src="/ICONS/logo.png" alt="logo" />
          <h3>
            <span style={{ color: "orange" }}>Job</span> Portal
          </h3>
        </div>
        <div className="flex flex-row align-center items-center gap-2">
          <p>{userName}</p>
          <Link to="/" ><button className="logout-button *:hover:text-black" onClick={() => {}}>
            <FaSignOutAlt className="w-8 h-6" />
          </button></Link>
        </div>
      </div>

      {/* Sidebar + Content */}
      <div className="dashboard-body">
        <div className="dashboard-sidebar">
          <ul className="sidebar-list">
            {(Array.isArray(menus) ? menus : []).map((menu) => (
              <Link to={menu.route} key={menu.mid} className="link-tab">
                <div className="list-component">
                  <li className="flex flex-row align-center items-center">
                    <img src={menu.icon} alt={menu.menu} className="w-5 h-5" />
                    <p>{menu.menu}</p>
                  </li>
                </div>
              </Link>
            ))}
          </ul>
        </div>

        <div className="dashboard-content">

          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
