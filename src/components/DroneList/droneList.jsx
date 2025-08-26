import React from "react";
import { useDrones } from "../../context/useDrones";
import "./droneList.css";
import DroneInfo from "./DroneInfo";

export default function DroneList({ onSelectDrone, selectedDrone, onClose }) {
  const { drones } = useDrones();

  return (
    <div className="drone-list">
      {/* Header with title + close button */}
      <div className="drone-list-header">
        <h3>DRONE FLYING</h3>
        <button className="close-btn" onClick={onClose}>×</button>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <button className="active">Drones</button>
        <button>Flights History</button>
      </div>

      {/* Scrollable List */}
      <div className="drone-list-items">
        <ul>
          {Object.values(drones).map((drone) => {
            const { registration, serial, Name, pilot, organization } =
              drone.properties;
            const color = registration.startsWith("SD-B") ? "#5CFC00" : "red";

            return (
              <li
                key={registration}
                className={`drone-item ${
                  selectedDrone === registration ? "active" : ""
                }`}
                onClick={() => onSelectDrone(registration)}
              >
                <DroneInfo
                  name={Name}
                  serial={serial}
                  registration={registration}
                  pilot={pilot}
                  organization={organization}
                  color={color}
                />
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
