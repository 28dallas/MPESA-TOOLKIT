import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import MessagesList from './screens/MessagesList'
import MessageDetail from './screens/MessageDetail'
import './App.css'

function App() {
  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<MessagesList />} />
          <Route path="/message/:id" element={<MessageDetail />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App