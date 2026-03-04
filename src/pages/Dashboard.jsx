import React, { useState, useEffect } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const [destinations, setDestinations] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDestinations();
  }, []);

  const fetchDestinations = async () => {
    const res = await API.get("/destinations");
    setDestinations(res.data);
  };

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="dashboard-container">
      
      {/* Sidebar */}
      <div className="sidebar">
        <h2>Smart Tourist</h2>
        <ul>
          <li className="active">Dashboard</li>
          <li>Destinations</li>
          <li>Bookings</li>
          <li>Profile</li>
        </ul>
        <button onClick={logout} className="logout-btn">
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <div className="topbar">
          <h2>Welcome 👋</h2>
        </div>

        <div className="cards">
          {destinations.map((dest) => (
            <div className="card" key={dest.id}>
              <img src={dest.imageUrl} alt={dest.name} />
              <h3>{dest.name}</h3>
              <p>{dest.location}</p>
              <button>Book Now</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;