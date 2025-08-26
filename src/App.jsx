// src/App.js
import React, { useState } from "react";
import DroneList from "./components/DroneList/droneList";
import MapView from "./components/mapView";
import Counter from "./components/counter";
import { DroneProvider } from "./context/useDrones";
import "./App.css";
import Header from "./components/Header/Header.component";
import Maptap from "./pages/map/map.component";
import Tabs from "./components/Taps/taps.component";
import Dashboard from "./pages/dashboard/dashboard";
 
function App() {
  const [selectedDrone, setSelectedDrone] = useState(null);

  return (
    <DroneProvider>
      <Header></Header>
      <Tabs 
      dashboard={<Dashboard/>} 
      map={< Maptap/>} 
    />
    </DroneProvider>
  );
}

export default App;
