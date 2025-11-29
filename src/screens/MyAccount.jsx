import React from 'react'
import { useNavigate } from 'react-router-dom'
import './MpesaMenu.css'

const MyAccount = () => {
  const navigate = useNavigate()

  const menuItems = [
    'Mini Statement',
    'Account Balance',
    'Change PIN',
    'My Phone Number'
  ]

  const handleBack = () => {
    navigate('/mpesa')
  }

  const handleMenuClick = (item) => {
    if (item === 'Account Balance') {
      alert('Your M-PESA balance is KSh 2,450.00')
    } else if (item === 'My Phone Number') {
      alert('Your registered number is 0712345678')
    } else {
      alert(`${item} feature coming soon`)
    }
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
        <div className="header-title">My Account</div>
      </div>

      <div className="menu-container">
        {menuItems.map((item, index) => (
          <div key={index} className="menu-option" onClick={() => handleMenuClick(item)}>
            {item}
          </div>
        ))}
      </div>

      <div className="button-container">
        <button className="mpesa-button" onClick={handleBack}>Back</button>
      </div>
    </div>
  )
}

export default MyAccount