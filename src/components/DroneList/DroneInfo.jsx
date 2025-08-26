import React from "react";
import "./DroneInfo.css"; 

export default function DroneInfo({ name, serial, registration, pilot, organization, color }) {
  return (
    <div className="drone-info">
      <div className="header">
        <span className="drone-name">{name}</span>
        <span className="status-dot" style={{ background: color }}></span>
      </div>

      <div className="info-grid">
        <p><strong>Serial #:</strong> {serial}</p>
        <p><strong>Registration #:</strong> {registration}</p>
        <p><strong>Pilot:</strong> {pilot}</p>
        <p><strong>Organization:</strong> {organization}</p>
      </div>
    </div>
  );
}
