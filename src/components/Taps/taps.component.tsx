import React, { useState } from "react";
import "./taps.style.css";

function Tabs({ dashboard, map }) {
  const [activeTab, setActiveTab] = useState("map");

  return (
    <div className="tabs-container">
      {/* Sidebar Tabs */}
      <div className="tabs-sidebar">
        <button
          className={`tab-btn ${activeTab === "dashboard" ? "active" : ""}`}
          onClick={() => setActiveTab("dashboard")}
        >
          <img src="/icons/dashboard.svg" alt="" />
          <h3>Dashboard</h3>
        </button>
        <button
          className={`tab-btn ${activeTab === "map" ? "active" : ""}`}
          onClick={() => setActiveTab("map")}
        >
          <img src="/icons/map.svg" alt="" />

          <h3>Map</h3>
        </button>
      </div>

      {/* Main Content */}
      <div className="tabs-content">
        {activeTab === "dashboard" && <div className="tab-page">{dashboard}</div>}
        {activeTab === "map" && <div className="tab-page">{map}</div>}
      </div>
    </div>
  );
}

export default Tabs;
