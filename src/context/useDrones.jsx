// src/context/DroneContext.js
import React, { createContext, useContext, useEffect, useState } from "react";
import { io } from "socket.io-client";

const DroneContext = createContext();

export const useDrones = () => useContext(DroneContext);

export const DroneProvider = ({ children }) => {
  const [drones, setDrones] = useState({}); // {registration: {properties, path: []}}

  useEffect(() => {
    const socket = io("https://sagerbackend.onrender.com");

    socket.on("message", (data) => {
      if (!data.features) return;
      const drone = data.features[0];
      const { registration } = drone.properties;

      setDrones((prev) => {
        const existing = prev[registration] || { ...drone, path: [] };
        return {
          ...prev,
          [registration]: {
            ...drone,
            path: [...existing.path, drone.geometry.coordinates],
            firstSeen: existing.firstSeen || Date.now(),
          },
        };
      });
    });

    return () => socket.disconnect();
  }, []);

  return (
    <DroneContext.Provider value={{ drones, setDrones }}>
      {children}
    </DroneContext.Provider>
  );
};

