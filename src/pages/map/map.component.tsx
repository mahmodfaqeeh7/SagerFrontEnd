// src/App.js
import React, { useState } from "react";

import "./map.style.css";
import Header from "../../components/Header/Header.component";
import { DroneProvider } from "../../context/useDrones";
import DroneList from "../../components/DroneList/droneList";
import MapView from "../../components/mapView";
import Counter from "../../components/counter";

function Maptap() {
    const [selectedDrone, setSelectedDrone] = useState(null);

    return (
        <>
            <div className="app">
                {/* Sidebar */}
                <div className="sidebar">

                    <DroneList
                        onSelectDrone={setSelectedDrone}
                        selectedDrone={selectedDrone}
                        onClose={() => {}} // <-- you control hide/show
                    />
                </div>

                {/* Map */}
                <main className="map-area">
                    <MapView
                        selectedDrone={selectedDrone}
                        onSelectDrone={setSelectedDrone}
                    />
                    <Counter />
                </main>
            </div>
        </>
    );
}

export default Maptap;
