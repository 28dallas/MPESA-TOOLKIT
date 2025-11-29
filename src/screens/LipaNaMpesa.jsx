import React from 'react'
import { useNavigate } from 'react-router-dom'
import './MpesaMenu.css'

const LipaNaMpesa = () => {
  const navigate = useNavigate()

  const menuItems = [
    { name: 'Pay Bill', path: '/paybill' },
    { name: 'Buy Goods and Services', path: '/buy-goods' }
  ]

  const handleBack = () => {
    navigate('/mpesa')
  }

  const handleMenuClick = (path) => {
    navigate(path)
  }

  return (
    <div className="screen-container">
      <div className="status-bar">
        <div className="status-left">12:43</div>
        <div className="status-right">
          <span>📶</span>
          <span>🔋</span>
        </div>
      </div>

      <div className="mpesa-header">
        <div className="header-title">Lipa na M-PESA</div>
      </div>

      <div className="menu-container">
        {menuItems.map((item, index) => (
          <div key={index} className="menu-option" onClick={() => handleMenuClick(item.path)}>
            {item.name}
          </div>
        ))}
      </div>

      <div className="button-container">
        <button className="mpesa-button" onClick={handleBack}>Back</button>
      </div>
    </div>
  )
}

export default LipaNaMpesa