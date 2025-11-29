import React from 'react'
import { useNavigate } from 'react-router-dom'
import './SimApplications.css'

const SimApplications = () => {
  const navigate = useNavigate()

  const handleMpesaClick = () => {
    navigate('/mpesa')
  }

  return (
    <div className="screen-container">
      {/* Status Bar */}
      <div className="status-bar">
        <div className="status-left">12:50</div>
        <div className="status-right">
          <div className="signal-bars">
            <div className="bar"></div>
            <div className="bar"></div>
            <div className="bar"></div>
            <div className="bar active"></div>
          </div>
          <div className="wifi-icon">📶</div>
          <div className="battery">63</div>
        </div>
      </div>

      {/* Navigation Bar */}
      <div className="nav-bar">
        <button className="nav-back">
          <span>←</span>
          <span>Back</span>
        </button>
        <div className="nav-title">SIM Applications</div>
      </div>



      {/* Main Content */}
      <div className="content-area">
        <div className="section-heading">SAFARICOM</div>
        <div className="menu-block">
          <div className="menu-item">Safaricom+</div>
          <div className="menu-divider"></div>
          <div className="menu-item menu-item-active" onClick={handleMpesaClick}>
            M-PESA
          </div>
        </div>
      </div>
    </div>
  )
}

export default SimApplications

