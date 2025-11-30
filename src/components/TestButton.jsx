import React from 'react'

const TestButton = () => {
  const addTestMessage = () => {
    const testMessage = {
      id: Date.now(),
      sender: 'MPESA',
      content: 'TK123ABC45 Confirmed. Ksh100.00 sent to TEST USER 0712345678 on 30/11/25 at 12:30 PM. New M-PESA balance is Ksh2500.00. Transaction cost, Ksh11.00. Amount you can transact within the day is 499,820.00. Earn interest daily on Ziidi MMF,Dial *334#',
      time: '12:30 PM',
      avatar: '#FFA726',
      preview: 'TK123ABC45 Confirmed. Ksh100.00 sent to TEST USER...',
      unread: 1
    }
    
    const existingMessages = JSON.parse(localStorage.getItem('mpesaMessages') || '[]')
    existingMessages.unshift(testMessage)
    localStorage.setItem('mpesaMessages', JSON.stringify(existingMessages))
    
    window.dispatchEvent(new StorageEvent('storage', {
      key: 'mpesaMessages',
      newValue: JSON.stringify(existingMessages)
    }))
    
    console.log('Test message added')
  }

  return (
    <button 
      onClick={addTestMessage}
      style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        padding: '10px',
        background: '#4285f4',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer'
      }}
    >
      Add Test Message
    </button>
  )
}

export default TestButton