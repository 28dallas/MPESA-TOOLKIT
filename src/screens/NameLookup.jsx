import React, { useState } from 'react'
import './NameLookup.css'

// A tiny helper that simulates or calls a real lookup API.
async function resolveMpesaName(number) {
  // If you set an environment variable VITE_MPESA_LOOKUP_URL, we will try to call it.
  // Example: VITE_MPESA_LOOKUP_URL=https://my-api/lookup
  const apiUrl = import.meta.env.VITE_MPESA_LOOKUP_URL
  if (apiUrl) {
    try {
      const resp = await fetch(`${apiUrl}?phone=${encodeURIComponent(number)}`)
      if (!resp.ok) throw new Error('API returned ' + resp.status)
      const data = await resp.json()
      // Expect { name: 'Full Name' }
      return data.name || null
    } catch (err) {
      console.error('Lookup API failed', err)
      throw err
    }
  }

  // Local fallback mapping (demo-only)
  const mock = {
    '+254700123456': 'Jane Njoroge',
    '+254711222333': 'Samuel Mwangi',
    '+254722333444': 'Asha Hassan'
  }

  // Normalize number to a +254 prefixed format for quick demo matching
  let normalized = number.trim()
  if (/^0/.test(normalized)) normalized = '+254' + normalized.slice(1)
  if (/^[0-9]{9}$/.test(normalized)) normalized = '+254' + normalized

  return mock[normalized] || null
}

export default function NameLookup() {
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)

  async function doLookup(e) {
    e && e.preventDefault()
    setError('')
    setResult(null)

    const trimmed = phone.trim()
    if (!trimmed) return setError('Please enter a phone number')
    if (!/^\+?[0-9\s-]{6,20}$/.test(trimmed)) return setError('Enter a valid phone number')

    setLoading(true)
    try {
      const name = await resolveMpesaName(trimmed)
      if (name) setResult({ name })
      else setResult({ name: null, message: 'No MPESA name found for this number (demo)' })
    } catch (err) {
      setError('Lookup failed. Check console and your VITE_MPESA_LOOKUP_URL config if you intended to use an API.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="screen-container name-lookup-screen">
      <div className="status-bar">
        <div className="status-left">12:43</div>
        <div className="status-right">📶 🔋</div>
      </div>

      <div className="lookup-header">Lookup MPESA Name by Phone</div>

      <form className="lookup-form" onSubmit={doLookup}>
        <label className="lookup-label">Phone number</label>
        <input
          className="lookup-input"
          placeholder="e.g. 0711222333 or +254711222333"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <div className="lookup-actions">
          <button className="lookup-button" type="submit">{loading ? 'Searching…' : 'Lookup'}</button>
          <button
            type="button"
            className="lookup-secondary"
            onClick={() => { setPhone(''); setError(''); setResult(null) }}
          >Clear</button>
        </div>
      </form>

      {error && <div className="lookup-error">⚠️ {error}</div>}

      {result && (
        <div className="lookup-result">
          {result.name ? (
            <div>
              <div className="label">MPESA Name</div>
              <div className="value">{result.name}</div>
            </div>
          ) : (
            <div className="not-found">{result.message || 'No result'}</div>
          )}
        </div>
      )}

      <div className="android-nav">
        <div className="android-nav-icon">◀</div>
        <div className="android-nav-icon">●</div>
        <div className="android-nav-icon">□</div>
      </div>
    </div>
  )
}
