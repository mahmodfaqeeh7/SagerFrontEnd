// src/components/MapView.js
import React, { useState, useEffect, useRef } from "react";
import Map, { Marker, Popup, Source, Layer } from "react-map-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { useDrones } from "../context/useDrones";

const MAPBOX_TOKEN =
  "pk.eyJ1IjoiYWxmYXFlaCIsImEiOiJjbWVweTNqNm0wcWJyMmpxejNodDUzZmNrIn0.5GnoYsdJ3sg9e5MkBSE9WQ";

export default function MapView({ selectedDrone, onSelectDrone }) {
  const { drones } = useDrones();
  const [hovered, setHovered] = useState(null);
  const mapRef = useRef(null);
  const lastCenteredRef = useRef(null); // 🆕 store last centered drone

  // Center map on selected drone ONLY ONCE
  useEffect(() => {
    if (!selectedDrone || !drones[selectedDrone]) return;

    if (lastCenteredRef.current === selectedDrone) return; // already centered

    const { geometry } = drones[selectedDrone];
    const [lng, lat] = geometry.coordinates;

    if (mapRef.current) {
      mapRef.current.flyTo({
        center: [lng, lat],
        zoom: 14,
        duration: 2000,
      });
      lastCenteredRef.current = selectedDrone; // mark as centered
    }
  }, [selectedDrone, drones]);

  return (
    <Map
      ref={mapRef}
      initialViewState={{
        longitude: 35.93,
        latitude: 31.95,
        zoom: 10,
      }}
      style={{ width: "100%", height: "100vh" }}
      mapStyle="mapbox://styles/mapbox/dark-v11"
      mapboxAccessToken={MAPBOX_TOKEN}
    >
      {Object.values(drones).map((drone) => {
        const { registration, altitude, yaw } = drone.properties;
        const [lng, lat] = drone.geometry.coordinates;
        const color = registration.startsWith("SD-B") ? "green" : "red";

        return (
          <React.Fragment key={registration}>
            <Marker longitude={lng} latitude={lat}>
              <div
                onClick={() => {
                  onSelectDrone(registration);
                  lastCenteredRef.current = null; // reset so it re-centers next time
                }}
                onMouseEnter={() => setHovered(drone)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  width: 15,
                  height: 15,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transform: `rotate(${yaw}deg)`,
                }}
              >
                <img
                  style={{ width: 35 }}
                  src={`/drones/${color}.svg`}
                  alt="Logo"
                />
              </div>
            </Marker>

            {/* Path */}
            {drone.path.length > 1 && (
              <Source
                id={`path-${registration}`}
                type="geojson"
                data={{
                  type: "Feature",
                  geometry: { type: "LineString", coordinates: drone.path },
                }}
              >
                <Layer
                  id={`line-${registration}`}
                  type="line"
                  paint={{ "line-color": color, "line-width": 2 }}
                />
              </Source>
            )}
          </React.Fragment>
        );
      })}

      {hovered && (
        <Popup
          longitude={hovered.geometry.coordinates[0]}
          latitude={hovered.geometry.coordinates[1]}
          anchor="top"
          onClose={() => setHovered(null)}
        >
          <div style={{ color: "black", fontSize: "14px" }}>
            <strong>{hovered.properties.registration}</strong>
            <br />
            Altitude: {hovered.properties.altitude}m
            <br />
            Flight time:{" "}
            {hovered.firstSeen
              ? Math.floor((Date.now() - hovered.firstSeen) / 1000)
              : "N/A"}
            s
          </div>
        </Popup>
      )}
    </Map>
  );
}
