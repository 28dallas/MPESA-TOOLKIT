import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import SimApplications from './screens/SimApplications'
import MpesaMenu from './screens/MpesaMenu'
import SendMoney from './screens/SendMoney'
import WithdrawCash from './screens/WithdrawCash'
import BuyAirtime from './screens/BuyAirtime'
import LipaNaMpesa from './screens/LipaNaMpesa'
import NameLookup from './screens/NameLookup'
import PayBill from './screens/PayBill'
import BuyGoods from './screens/BuyGoods'
import MyAccount from './screens/MyAccount'
import TransactionComplete from './screens/TransactionComplete'
import MessagesList from './screens/MessagesList'
import MessageDetail from './screens/MessageDetail'
import './App.css'

function App() {
  return (
    <Router>
      <div className="phone-container">
        <div className="phone-screen">
          <Routes>
            <Route path="/" element={<SimApplications />} />
            <Route path="/mpesa" element={<MpesaMenu />} />
            <Route path="/send-money" element={<SendMoney />} />
            <Route path="/withdraw-cash" element={<WithdrawCash />} />
            <Route path="/buy-airtime" element={<BuyAirtime />} />
            <Route path="/lipa-na-mpesa" element={<LipaNaMpesa />} />
            <Route path="/lookup" element={<NameLookup />} />
            <Route path="/paybill" element={<PayBill />} />
            <Route path="/buy-goods" element={<BuyGoods />} />
            <Route path="/my-account" element={<MyAccount />} />
            <Route path="/transaction-complete" element={<TransactionComplete />} />
            <Route path="/messages" element={<MessagesList />} />
            <Route path="/message/:id" element={<MessageDetail />} />
          </Routes>
        </div>
      </div>
    </Router>
  )
}

export default App

