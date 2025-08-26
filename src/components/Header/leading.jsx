import React from 'react'
import "./leading.css"

function Leading() {
  return (
    <div className="leading">
      {/* Icons */}
      <div className="icons">
        <img src="/icons/cam.svg" alt="Camera" />
        <img src="/icons/lang.svg" alt="Language" />
        <img src="/icons/notification.svg" alt="Notifications" />
      </div>

      {/* Separator */}
      <div className="separator"></div>

      {/* User Info */}
      <div className="user-info">
        <h4>Hello <strong>Mohammad Omar</strong></h4>
        <p>Software Engineer</p>
      </div>
    </div>
  )
}

export default Leading
