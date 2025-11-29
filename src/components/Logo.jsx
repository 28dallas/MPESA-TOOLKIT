import React from 'react'
import './Logo.css'

const Logo = () => {
  return (
    <div className="logo-container">
      <div className="logo-background">
        <div className="gear-container">
          <div className="gear gear-large">
            <div className="gear-teeth"></div>
            <div className="gear-center"></div>
          </div>
          <div className="gear gear-small">
            <div className="gear-teeth"></div>
            <div className="gear-center"></div>
          </div>
        </div>
        <div className="sim-card">
          <div className="sim-chip">
            <div className="chip-pattern">
              <div className="chip-line horizontal"></div>
              <div className="chip-line horizontal"></div>
              <div className="chip-line vertical"></div>
              <div className="chip-line vertical"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Logo

