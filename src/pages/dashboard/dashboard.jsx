import React from "react";
import "./dashboard.css";

export default function Dashboard() {
  return (
    <div className="dashboard">
      <h2 className="title">📊 Drone Operations Dashboard</h2>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="card">
          <p>Total Drones</p>
          <h3>13</h3>
        </div>
        <div className="card active">
          <p>Active</p>
          <h3>8</h3>
        </div>
        <div className="card offline">
          <p>Offline</p>
          <h3>2</h3>
        </div>
        <div className="card alerts">
          <p>Alerts Today</p>
          <h3>5</h3>
        </div>
      </div>

      {/* Status Bars */}
      <div className="charts">
        <div className="chart-box">
          <h4>Drone Status</h4>
          <div className="bar">
            <div className="bar-segment active" style={{ width: "60%" }}></div>
            <div className="bar-segment idle" style={{ width: "25%" }}></div>
            <div className="bar-segment offline" style={{ width: "15%" }}></div>
          </div>
          <div className="legend">
            <span className="dot active"></span> Active  
            <span className="dot idle"></span> Idle  
            <span className="dot offline"></span> Offline
          </div>
        </div>

        <div className="chart-box">
          <h4>Flights This Week</h4>
          <ul className="flight-list">
            <li><span>Mon</span><div className="progress"><div style={{width:"40%"}}></div></div></li>
            <li><span>Tue</span><div className="progress"><div style={{width:"70%"}}></div></div></li>
            <li><span>Wed</span><div className="progress"><div style={{width:"30%"}}></div></div></li>
            <li><span>Thu</span><div className="progress"><div style={{width:"60%"}}></div></div></li>
            <li><span>Fri</span><div className="progress"><div style={{width:"80%"}}></div></div></li>
            <li><span>Sat</span><div className="progress"><div style={{width:"50%"}}></div></div></li>
            <li><span>Sun</span><div className="progress"><div style={{width:"90%"}}></div></div></li>
          </ul>
        </div>
      </div>

      {/* Fun Fact */}
      <div className="fun-fact">
        🛸 Fun fact: Your drones flew enough distance to deliver pizza 🍕 to the Moon 🚀
      </div>
    </div>
  );
}
