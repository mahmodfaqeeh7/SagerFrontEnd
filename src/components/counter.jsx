// src/components/Counter.js
import React from "react";
import { useDrones } from "../context/useDrones";
import './counter.css'

export default function Counter() {
  const { drones } = useDrones();
  const redCount = Object.values(drones).filter(
    (d) => !d.properties.registration.startsWith("SD-B")
  ).length;

  return (
    <div className="map-area counter"
      
    >
       <div className="circle">{redCount}</div> Offline Drones 
    </div>
  );
}
