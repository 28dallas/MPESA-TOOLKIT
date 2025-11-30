import { useState } from 'react'
import './NameEditor.css'

const NameEditor = ({ messageData, onSave, onCancel }) => {
  const [phone, setPhone] = useState(messageData.phone || '')
  const [name, setName] = useState(messageData.name || '')
  const [amount, setAmount] = useState(messageData.amount || '')
  const [time, setTime] = useState(messageData.time || '')
  const [balance, setBalance] = useState(messageData.balance || '')

  const handleSave = () => {
    onSave({
      phone: phone.trim(),
      name: name.trim().toUpperCase(),
      amount: amount.trim(),
      time: time.trim(),
      balance: balance.trim()
    })
  }

  return (
    <div className="name-editor-overlay">
      <div className="name-editor">
        <h3>Edit Message Details</h3>
        
        <label>Phone Number:</label>
        <input
          type="text"
          value={phone}
          readOnly
          style={{ backgroundColor: '#333', color: '#999' }}
        />
        
        <label>Name:</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter name"
          autoFocus
        />
        
        <label>Amount:</label>
        <input
          type="text"
          value={amount}
          readOnly
          style={{ backgroundColor: '#333', color: '#999' }}
        />
        
        <label>Time:</label>
        <input
          type="text"
          value={time}
          readOnly
          style={{ backgroundColor: '#333', color: '#999' }}
        />
        
        <label>M-PESA Balance:</label>
        <input
          type="text"
          value={balance}
          onChange={(e) => setBalance(e.target.value)}
          placeholder="Enter balance"
        />
        
        <div className="editor-buttons">
          <button onClick={onCancel}>Cancel</button>
          <button onClick={handleSave}>Save</button>
        </div>
      </div>
    </div>
  )
}

export default NameEditor