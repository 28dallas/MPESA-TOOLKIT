import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './MpesaMenu.css'

const BuyAirtime = () => {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [phoneNumber, setPhoneNumber] = useState('')
  const [amount, setAmount] = useState('')
  const [pin, setPin] = useState('')

  const handleBack = () => {
    if (step === 1) {
      navigate('/mpesa')
    } else {
      setStep(step - 1)
    }
  }

  const handleNext = () => {
    if (step === 1 && phoneNumber) {
      setStep(2)
    } else if (step === 2 && amount) {
      setStep(3)
    } else if (step === 3 && pin) {
      navigate('/transaction-complete', { 
        state: { 
          type: 'Buy Airtime',
          phone: phoneNumber,
          amount: amount,
          fee: '0.00'
        }
      })
    }
  }

  const renderStep = () => {
    switch(step) {
      case 1:
        return (
          <div className="input-container">
            <div className="input-label">Enter phone number:</div>
            <input 
              type="tel" 
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="07XXXXXXXX"
              className="mpesa-input"
              maxLength="10"
            />
          </div>
        )
      case 2:
        return (
          <div className="input-container">
            <div className="input-label">Enter amount:</div>
            <input 
              type="number" 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0"
              className="mpesa-input"
              min="5"
            />
            <div className="info-text">Min: KSh 5, Max: KSh 10,000</div>
          </div>
        )
      case 3:
        return (
          <div className="confirmation-container">
            <div className="confirm-text">Buy KSh {amount} airtime for {phoneNumber}?</div>
            <div className="fee-text">Fee: KSh 0.00</div>
            <div className="input-label">Enter M-PESA PIN:</div>
            <input 
              type="password" 
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              className="mpesa-input"
              maxLength="4"
            />
          </div>
        )
      default:
        return null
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
        <div className="header-title">Buy Airtime</div>
      </div>

      <div className="content-area">
        {renderStep()}
      </div>

      <div className="button-container">
        <button className="mpesa-button" onClick={handleBack}>Back</button>
        <button className="mpesa-button" onClick={handleNext}>
          {step === 3 ? 'Buy' : 'OK'}
        </button>
      </div>
    </div>
  )
}

export default BuyAirtime