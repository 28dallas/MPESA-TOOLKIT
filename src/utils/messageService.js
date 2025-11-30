const lookupName = (phone) => {
  // Check saved names first
  const savedNames = JSON.parse(localStorage.getItem('nameMap') || '{}')
  if (savedNames[phone]) {
    return savedNames[phone]
  }
  
  // Default names
  const names = {
    '0708816452': 'VICTOR BENZO',
    '0711222333': 'SAMUEL MWANGI', 
    '0722333444': 'ASHA HASSAN',
    '0700123456': 'JANE NJOROGE'
  }
  return names[phone] || 'UNKNOWN USER'
}

export const generateMpesaMessage = (transactionData, transactionId) => {
  const { type, amount, fee, phone, business, till, agent } = transactionData
  const balance = `Ksh${Math.floor(Math.random() * 3000)}.00`
  const now = new Date()
  const date = now.toLocaleDateString('en-GB')
  const time = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
  
  console.log('Using exact transaction data:', {
    type, 
    amount, 
    phone, 
    date,
    time,
    fee
  })
  
  let message = ''
  let preview = ''
  
  if (type === 'Send Money' && phone) {
    const recipientName = lookupName(phone)
    message = `${transactionId} Confirmed. Ksh${amount} sent to ${recipientName} ${phone} on ${date} at ${time}. New M-PESA balance is ${balance}. Transaction cost, Ksh${fee}. Amount you can transact within the day is 499,820.00. Earn interest daily on Ziidi MMF,Dial *334#`
    preview = `${transactionId} Confirmed. Ksh${amount} sent to ${recipientName} ${phone}...`
  } else if (type === 'Pay Bill' && business) {
    message = `${transactionId} Confirmed. Ksh${amount} paid to ${business} on ${date} at ${time}. New M-PESA balance is ${balance}. Transaction cost, Ksh${fee}. Amount you can transact within the day is 499,820.00. Earn interest daily on Ziidi MMF,Dial *334#`
    preview = `${transactionId} Confirmed. Ksh${amount} paid to ${business}...`
  } else {
    message = `${transactionId} Confirmed. Ksh${amount} transaction on ${date} at ${time}. New M-PESA balance is ${balance}. Transaction cost, Ksh${fee}. Amount you can transact within the day is 499,820.00. Earn interest daily on Ziidi MMF,Dial *334#`
    preview = `${transactionId} Confirmed. Ksh${amount} transaction...`
  }
  
  return {
    id: Date.now(),
    sender: 'MPESA',
    content: message,
    time: time,
    avatar: '#FFA726',
    preview: preview,
    unread: 1,
    // Store original transaction data for editing
    originalData: {
      phone: phone,
      amount: amount,
      date: date,
      time: time,
      fee: fee,
      type: type
    }
  }
}

export const sendToMessagesApp = (messageData) => {
  console.log('Sending message:', messageData)
  
  // Store message
  const existingMessages = JSON.parse(localStorage.getItem('mpesaMessages') || '[]')
  existingMessages.unshift(messageData)
  localStorage.setItem('mpesaMessages', JSON.stringify(existingMessages))
  console.log('Message stored. Total messages:', existingMessages.length)
  
  // Trigger storage event for same-origin communication
  window.dispatchEvent(new StorageEvent('storage', {
    key: 'mpesaMessages',
    newValue: JSON.stringify(existingMessages)
  }))
  
  // Open messages app
  setTimeout(() => {
    const messagesUrl = window.location.hostname === 'localhost' 
      ? 'http://localhost:5174' 
      : 'https://joyful-sfogliatella-7bff7c.netlify.app/messages'
    console.log('Opening messages app at:', messagesUrl)
    window.open(messagesUrl, '_blank')
  }, 500)
}