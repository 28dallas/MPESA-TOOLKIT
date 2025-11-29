import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './MpesaMenu.css'

const PayBill = () => {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [businessNumber, setBusinessNumber] = useState('')
  const [accountNumber, setAccountNumber] = useState('')
  const [amount, setAmount] = useState('')
  const [pin, setPin] = useState('')

  const handleBack = () => {
    if (step === 1) {
      navigate('/lipa-na-mpesa')
    } else {
      setStep(step - 1)
    }
  }

  const handleNext = () => {
    if (step === 1 && businessNumber) {
      setStep(2)
    } else if (step === 2 && accountNumber) {
      setStep(3)
    } else if (step === 3 && amount) {
      setStep(4)
    } else if (step === 4 && pin) {
      navigate('/transaction-complete', { 
        state: { 
          type: 'Pay Bill',
          business: businessNumber,
          account: accountNumber,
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
            <div className="input-label">Enter business no.:</div>
            <input 
              type="number" 
              value={businessNumber}
              onChange={(e) => setBusinessNumber(e.target.value)}
              placeholder="Business Number"
              className="mpesa-input"
            />
          </div>
        )
      case 2:
        return (
          <div className="input-container">
            <div className="input-label">Enter account no.:</div>
            <input 
              type="text" 
              value={accountNumber}
              onChange={(e) => setAccountNumber(e.target.value)}
              placeholder="Account Number"
              className="mpesa-input"
            />
          </div>
        )
      case 3:
        return (
          <div className="input-container">
            <div className="input-label">Enter amount:</div>
            <input 
              type="number" 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0"
              className="mpesa-input"
              min="1"
            />
          </div>
        )
      case 4:
        return (
          <div className="confirmation-container">
            <div className="confirm-text">Pay KSh {amount} to {businessNumber}?</div>
            <div className="confirm-text">Account: {accountNumber}</div>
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
        <div className="header-title">Pay Bill</div>
      </div>

      <div className="content-area">
        {renderStep()}
      </div>

      <div className="button-container">
        <button className="mpesa-button" onClick={handleBack}>Back</button>
        <button className="mpesa-button" onClick={handleNext}>
          {step === 4 ? 'Pay' : 'OK'}
        </button>
      </div>
    </div>
  )
}

export default PayBill