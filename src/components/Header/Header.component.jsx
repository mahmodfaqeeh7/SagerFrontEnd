import React from "react";
import "./Header.css"; // Import the styles
import Leading from "./leading";

export default function Header() {
  return (
    <header className="header-container">
      <div className="header-top">
        {/* Logo on the left */}
        <div className="logo">
          <img src='/sager.svg' alt="Logo" />
        </div>

        {/* Action on the right */}
      <div>
        <Leading></Leading>
      </div>
      </div>


     
    </header>
  );
}
