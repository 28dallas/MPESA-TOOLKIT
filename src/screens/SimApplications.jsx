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
        <div className="status-left">
          <span className="time">9:57</span>
          <span className="whatsapp-icon">💬</span>
          <span className="snapchat-icon">👻</span>
          <span className="instagram-icon">📷</span>
        </div>
      </div>

      {/* Header */}
      <div className="header">
        <span className="back-arrow">←</span>
        <span className="header-title">Safaricom</span>
        <span className="checkmark">✓</span>
      </div>

      {/* Menu Items */}
      <div className="menu-items">
        <div className="menu-item">
          <span>Safaricom+</span>
          <span className="arrow">›</span>
        </div>
        <div className="menu-item" onClick={handleMpesaClick}>
          <span>M-PESA</span>
          <span className="arrow">›</span>
        </div>
      </div>
    </div>
  )
}

export default SimApplications

