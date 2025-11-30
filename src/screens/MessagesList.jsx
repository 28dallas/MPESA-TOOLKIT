import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './MessagesList.css'

const MessagesList = () => {
  const navigate = useNavigate()
  
  const defaultMessages = [
    {
      id: 1,
      sender: 'MPESA',
      preview: 'TKTBABIJNT Confirmed. Fuliza M-Pesa amount is Ksh 22.00. Acc...',
      time: '8:41 PM',
      unread: 5,
      avatar: '#FFA726'
    },
    {
      id: 2,
      sender: 'AIRTEL',
      preview: 'You have subscribed to Tubonge ALLNET Daily offer with Airtel call...',
      time: '8:36 PM',
      unread: 158,
      avatar: '#E91E63'
    },
    {
      id: 3,
      sender: 'BETIKA PIN',
      preview: 'Your Betika account verification code is 366639. Enter this to activ...',
      time: '4:01 PM',
      unread: 2,
      avatar: '#E91E63'
    },
    {
      id: 4,
      sender: 'Zapnet',
      preview: 'M-PESA.CONFIRMED You have r...',
      time: '10:28 AM',
      unread: 0,
      avatar: '#9C27B0'
    },
    {
      id: 5,
      sender: 'Okoa Jahazi',
      preview: 'You will not be able to access Okoa Jahazi for the next 24 hours due t...',
      time: '8:22 AM',
      unread: 70,
      avatar: '#FFA726'
    }
  ]
  
  const [messages, setMessages] = useState(defaultMessages)
  
  useEffect(() => {
    const loadMessages = () => {
      const storedMessages = JSON.parse(localStorage.getItem('mpesaMessages') || '[]')
      console.log('Loading messages:', storedMessages)
      
      let updatedMessages = [...defaultMessages]
      
      if (storedMessages.length > 0) {
        // Update the MPESA message with new content and unread count
        updatedMessages = updatedMessages.map(msg => {
          if (msg.sender === 'MPESA') {
            const latestMpesa = storedMessages[0] // Get latest M-PESA message
            return {
              ...msg,
              preview: latestMpesa.preview,
              time: latestMpesa.time,
              unread: msg.unread + storedMessages.length
            }
          }
          return msg
        })
      }
      
      setMessages(updatedMessages)
    }
    
    loadMessages()
    
    // Listen for storage events
    const handleStorageChange = (e) => {
      if (e.key === 'mpesaMessages') {
        loadMessages()
      }
    }
    
    window.addEventListener('storage', handleStorageChange)
    const interval = setInterval(loadMessages, 500)
    
    return () => {
      window.removeEventListener('storage', handleStorageChange)
      clearInterval(interval)
    }
  }, [])

  return (
    <div className="messages-container">
      <div className="header">
        <div className="header-left">
          <h1>Google Messages</h1>
        </div>
        <div className="header-right">
          <button className="search-btn" onClick={() => {
            const testMessage = {
              id: Date.now(),
              sender: 'MPESA',
              content: 'TK123TEST Confirmed. Ksh350 sent to TEST USER 0706055667 on 30/11/25 at 12:30 PM. New M-PESA balance is Ksh2500.00. Transaction cost, Ksh11.00. Amount you can transact within the day is 499,820.00. Earn interest daily on Ziidi MMF,Dial *334#',
              time: '12:30 PM',
              avatar: '#FFA726',
              preview: 'TK123TEST Confirmed. Ksh350 sent to TEST USER...',
              unread: 1
            }
            const existing = JSON.parse(localStorage.getItem('mpesaMessages') || '[]')
            existing.unshift(testMessage)
            localStorage.setItem('mpesaMessages', JSON.stringify(existing))
            window.location.reload()
          }}>➕</button>
          <button className="search-btn" onClick={() => window.location.reload()}>🔄</button>
          <button className="search-btn">🔍</button>
          <div className="profile-avatar">🌍</div>
        </div>
      </div>
      
      <div className="messages-list">
        {messages.map(message => (
          <div 
            key={message.id} 
            className="message-item"
            onClick={() => navigate(`/message/${message.id || message.id}`)}
          >
            <div 
              className="avatar"
              style={{ backgroundColor: message.avatar }}
            >
              👤
            </div>
            <div className="message-content">
              <div className="message-header">
                <span className="sender">{message.sender}</span>
                <span className="time">{message.time}</span>
              </div>
              <div className="preview">{message.preview}</div>
            </div>
            {message.unread > 0 && (
              <div className="unread-badge">{message.unread}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default MessagesList