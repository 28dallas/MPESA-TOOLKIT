import React from 'react'
import { useNavigate } from 'react-router-dom'
import './MpesaMenu.css'

const MpesaMenu = () => {
  const navigate = useNavigate()

  const menuItems = [
    { name: 'Send Money', path: '/send-money' },
    { name: 'Withdraw Cash', path: '/withdraw-cash' },
    { name: 'Lookup MPESA Name', path: '/lookup' },
    { name: 'Buy Airtime', path: '/buy-airtime' },
    { name: 'Loans and Savings', path: '/mpesa' },
    { name: 'Lipa na M-PESA', path: '/lipa-na-mpesa' },
    { name: 'My Account', path: '/my-account' }
  ]

  const handleBack = () => {
    navigate('/')
  }

  const handleMenuClick = (path) => {
    navigate(path)
  }

  return (
    <div className="screen-container">
      {/* Status Bar */}
      <div className="status-bar">
        <div className="status-left">12:43</div>
        <div className="status-right">
          <span>📶</span>
          <span>📶</span>
          <span>🔋</span>
        </div>
      </div>

      {/* Header */}
      <div className="mpesa-header">
        <div className="header-title">SIM Toolkit</div>
      </div>

      {/* Main Menu */}
      <div className="menu-container">
        {menuItems.map((item, index) => (
          <div key={index} className="menu-option" onClick={() => handleMenuClick(item.path)}>
            {item.name}
          </div>
        ))}
      </div>

      {/* Android Navigation Bar */}
      <div className="android-nav">
        <div className="android-nav-icon" onClick={handleBack}>◀</div>
        <div className="android-nav-icon">●</div>
        <div className="android-nav-icon">□</div>
      </div>
    </div>
  )
}

export default MpesaMenu

