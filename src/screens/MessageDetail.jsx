import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import NameEditor from '../components/NameEditor'
import './MessageDetail.css'

const MessageDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [messages, setMessages] = useState([])
  const [showNameEditor, setShowNameEditor] = useState(false)
  const [editingMessageId, setEditingMessageId] = useState(null)
  
  useEffect(() => {
    const storedMessages = JSON.parse(localStorage.getItem('mpesaMessages') || '[]')
    
    if (id === '1') { // MPESA inbox
      const defaultMessage = {
        id: 'default',
        sender: 'MPESA',
        content: 'TKQBAB6Y13 Confirmed. Ksh150.00 sent to VICTOR BENZO 0708816452 on 26/11/25 at 3:37 PM. New M-PESA balance is Ksh0.00. Transaction cost, Ksh7.00. Amount you can transact within the day is 499,820.00. Earn interest daily on Ziidi MMF,Dial *334#',
        time: 'Wednesday • 3:37 PM',
        avatar: '#FFA726'
      }
      
      // Combine stored messages with default message
      const allMessages = [...storedMessages, defaultMessage]
      setMessages(allMessages)
    } else {
      // Handle other message types
      const foundMessage = storedMessages.find(msg => msg.id.toString() === id)
      if (foundMessage) {
        setMessages([foundMessage])
      }
    }
  }, [id])
  
  const extractMessageData = (message) => {
    if (!message || !message.content) return { name: '', phone: '', amount: '', time: '', balance: '' }
    
    const nameMatch = message.content.match(/sent to ([A-Z\s]+) (\d{10})/)
    const amountMatch = message.content.match(/Ksh(\d+)/)
    const balanceMatch = message.content.match(/M-PESA balance is (Ksh[\d,]+\.\d{2})/)
    
    return {
      name: nameMatch ? nameMatch[1].trim() : '',
      phone: nameMatch ? nameMatch[2] : '',
      amount: amountMatch ? amountMatch[1] : '',
      time: message.time || '',
      balance: balanceMatch ? balanceMatch[1] : ''
    }
  }

  const handleMessageEdit = (message) => {
    setEditingMessageId(message.id || message.content)
    setShowNameEditor(true)
  }

  const handleMessageSave = (updatedData) => {
    const updatedMessages = messages.map(msg => {
      if ((msg.id && msg.id === editingMessageId) || msg.content === editingMessageId) {
        let newContent = msg.content
        
        // Update name and phone number
        if (updatedData.name && updatedData.phone) {
          newContent = newContent.replace(
            /sent to [A-Z\s]+ \d{10}/,
            `sent to ${updatedData.name} ${updatedData.phone}`
          )
        }
        
        // Update amount (first occurrence only - transaction amount)
        if (updatedData.amount) {
          newContent = newContent.replace(
            /Ksh\d+/,
            `Ksh${updatedData.amount}`
          )
        }
        
        // Update M-PESA balance
        if (updatedData.balance) {
          newContent = newContent.replace(
            /M-PESA balance is Ksh[\d,]+\.\d{2}/,
            `M-PESA balance is ${updatedData.balance}`
          )
        }
        
        // Update time in message content
        if (updatedData.time) {
          newContent = newContent.replace(
            /at \d{1,2}:\d{2} [AP]M/,
            `at ${updatedData.time}`
          )
        }
        
        return { 
          ...msg, 
          content: newContent,
          time: updatedData.time || msg.time,
          preview: `${msg.content.split(' ')[0]} Confirmed. Ksh${updatedData.amount || '150'} sent to ${updatedData.name || 'USER'}...`
        }
      }
      return msg
    })
    
    setMessages(updatedMessages)
    
    // Update localStorage for the specific message
    const storedMessages = JSON.parse(localStorage.getItem('mpesaMessages') || '[]')
    const updatedStoredMessages = storedMessages.map(msg => {
      if ((msg.id && msg.id === editingMessageId) || msg.content === editingMessageId) {
        let newContent = msg.content
        
        if (updatedData.name && updatedData.phone) {
          newContent = newContent.replace(
            /sent to [A-Z\s]+ \d{10}/,
            `sent to ${updatedData.name} ${updatedData.phone}`
          )
        }
        
        if (updatedData.amount) {
          newContent = newContent.replace(
            /Ksh\d+/,
            `Ksh${updatedData.amount}`
          )
        }
        
        if (updatedData.balance) {
          newContent = newContent.replace(
            /M-PESA balance is Ksh[\d,]+\.\d{2}/,
            `M-PESA balance is ${updatedData.balance}`
          )
        }
        
        if (updatedData.time) {
          newContent = newContent.replace(
            /at \d{1,2}:\d{2} [AP]M/,
            `at ${updatedData.time}`
          )
        }
        
        return { 
          ...msg, 
          content: newContent,
          time: updatedData.time || msg.time,
          preview: `${msg.content.split(' ')[0]} Confirmed. Ksh${updatedData.amount || '150'} sent to ${updatedData.name || 'USER'}...`
        }
      }
      return msg
    })
    localStorage.setItem('mpesaMessages', JSON.stringify(updatedStoredMessages))
    
    setShowNameEditor(false)
  }

  if (messages.length === 0) return <div>Loading...</div>
  
  const mainMessage = messages[0] // Use first message for header info

  return (
    <div className="message-detail-container">
      <div className="message-header">
        <button className="back-btn" onClick={() => navigate('/')}>
          ←
        </button>
        <div 
          className="sender-avatar"
          style={{ backgroundColor: mainMessage.avatar }}
        >
          👤
        </div>
        <div className="sender-info">
          <h2>{mainMessage.sender}</h2>
        </div>
        <button className="menu-btn">⋮</button>
      </div>
      
      <div className="message-content">
        {messages.map((message, index) => (
          <div key={message.id || index} className="message-bubble" onClick={() => handleMessageEdit(message)}>
            <p>{message.content}</p>
            <div className="message-time">{message.time}</div>
          </div>
        ))}
        
        <div className="message-actions">
          <div className="new-messages-indicator">
            ↓ 5 new messages
          </div>
        </div>
        
        <div className="reply-notice">
          <p>Can't reply to this short code. <span className="learn-more">Learn more</span></p>
        </div>
      </div>
      
      {showNameEditor && (
        <NameEditor
          messageData={extractMessageData(messages.find(m => (m.id && m.id === editingMessageId) || m.content === editingMessageId) || {})}
          onSave={handleMessageSave}
          onCancel={() => setShowNameEditor(false)}
        />
      )}
    </div>
  )
}

export default MessageDetail