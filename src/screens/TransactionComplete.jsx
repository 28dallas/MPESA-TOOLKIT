import React, { useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { generateMpesaMessage, sendToMessagesApp } from '../utils/messageService'
import './MpesaMenu.css'

const TransactionComplete = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const transactionData = location.state

  const generateTransactionId = () => {
    return 'QK' + Math.random().toString(36).substr(2, 8).toUpperCase()
  }

  const transactionId = generateTransactionId()

  useEffect(() => {
    console.log('TransactionComplete loaded with data:', transactionData)
    if (transactionData) {
      const messageData = generateMpesaMessage(transactionData, transactionId)
      console.log('Generated message:', messageData)
      
      // Send message automatically after 1 second
      setTimeout(() => {
        console.log('Auto-sending to messages app...')
        sendToMessagesApp(messageData)
      }, 1000)
    }

    const timer = setTimeout(() => {
      navigate('/mpesa')
    }, 5000)

    return () => clearTimeout(timer)
  }, [navigate, transactionData, transactionId])

  const handleOK = () => {
    navigate('/mpesa')
  }

  const handleSendMessage = () => {
    if (transactionData) {
      const messageData = generateMpesaMessage(transactionData, transactionId)
      console.log('Manual send - Message data:', messageData)
      sendToMessagesApp(messageData)
    } else {
      console.log('No transaction data available')
    }
  }



  const renderTransactionDetails = () => {
    if (!transactionData) return null

    const { type, amount, fee } = transactionData

    return (
      <div className="transaction-details">
        <div className="success-message">✓ Transaction Successful</div>
        
        <div className="transaction-info">
          <div className="info-line">
            <span className="label">{transactionId}</span>
          </div>
          <div className="info-line">
            <span className="label">{type} of KSh {amount}</span>
          </div>
          
          {transactionData.phone && (
            <div className="info-line">
              <span className="label">to {transactionData.phone}</span>
            </div>
          )}
          
          {transactionData.business && (
            <div className="info-line">
              <span className="label">to {transactionData.business}</span>
            </div>
          )}
          
          {transactionData.till && (
            <div className="info-line">
              <span className="label">to Till {transactionData.till}</span>
            </div>
          )}
          
          {transactionData.agent && (
            <div className="info-line">
              <span className="label">from Agent {transactionData.agent}</span>
            </div>
          )}
          
          <div className="info-line">
            <span className="label">Transaction cost KSh {fee}</span>
          </div>
          
          <div className="info-line">
            <span className="label">New M-PESA balance is KSh 2,{Math.floor(Math.random() * 900) + 100}.00</span>
          </div>
        </div>
        
        <div className="sms-notice">
          You will receive an SMS confirmation shortly.
        </div>
      </div>
    )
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
        <div className="header-title">M-PESA</div>
      </div>

      <div className="content-area">
        {renderTransactionDetails()}
      </div>

      <div className="button-container">
        <button className="mpesa-button" onClick={handleSendMessage}>Send SMS</button>
        <button className="mpesa-button" onClick={handleOK}>OK</button>
      </div>
    </div>
  )
}

export default TransactionComplete