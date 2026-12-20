'use client'

import { useState } from 'react'
import { CONTACT_EMAIL } from '../lib/site'
import { EMAIL_MAX_LENGTH, isValidEmail } from '../lib/email'

const ACCESS_OPTIONS = ['Yes, full access', 'Yes, a free plan is enough', 'No']

function isHttpUrl(value: string): boolean {
  try {
    const u = new URL(value)
    return u.protocol === 'http:' || u.protocol === 'https:'
  } catch {
    return false
  }
}

// Same delivery as /advertise: opens a prefilled mail to CONTACT_EMAIL.
export default function ReviewForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [product, setProduct] = useState('')
  const [website, setWebsite] = useState('')
  const [access, setAccess] = useState(ACCESS_OPTIONS[0])
  const [about, setAbout] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')

    // Honeypot: real users never fill this. Pretend success, send nothing.
    if (honeypot.trim()) {
      setSent(true)
      return
    }
    if (!name.trim() || !product.trim() || !about.trim()) {
      setError('Please fill in all required fields.')
      return
    }
    if (!isValidEmail(email.trim())) {
      setError('Enter a valid email address.')
      return
    }
    if (!isHttpUrl(website.trim())) {
      setError('Enter a valid website URL, including https://')
      return
    }

    const body = [
      'Form: get-reviewed',
      `Your name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Product name: ${product.trim()}`,
      `Website: ${website.trim()}`,
      `Can you give me free access for a week?: ${access}`,
      `What does it do, and who is it for?: ${about.trim()}`,
    ].join('\n')

    try {
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
        `[get-reviewed] ${product.trim()}`
      )}&body=${encodeURIComponent(body)}`
      setSent(true)
    } catch {
      setError('Something went wrong. Please try again.')
    }
  }

  if (sent) {
    return (
      <div className="form-box" role="status">
        <div className="card-name">Request sent.</div>
        <p style={{ marginBottom: 0 }}>I&apos;ll reply by email.</p>
      </div>
    )
  }

  return (
    <form className="form-box" onSubmit={handleSubmit}>
      <div
        aria-hidden="true"
        style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}
      >
        <input type="text" name="company_website" tabIndex={-1} autoComplete="off"
          value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="rv-name">Your name</label>
        <input id="rv-name" className="form-input" type="text" required autoComplete="name"
          maxLength={200} value={name} onChange={(e) => setName(e.target.value)} />
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="rv-email">Email</label>
        <input id="rv-email" className="form-input" type="email" required autoComplete="email"
          maxLength={EMAIL_MAX_LENGTH} value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="rv-product">Product name</label>
        <input id="rv-product" className="form-input" type="text" required maxLength={200}
          value={product} onChange={(e) => setProduct(e.target.value)} />
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="rv-website">Website</label>
        <input id="rv-website" className="form-input" type="url" required maxLength={2000}
          value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="rv-access">Can you give me free access for a week?</label>
        <select id="rv-access" className="form-input" value={access}
          onChange={(e) => setAccess(e.target.value)}>
          {ACCESS_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="rv-about">What does it do, and who is it for?</label>
        <textarea id="rv-about" className="form-input form-textarea" style={{ minHeight: 96 }}
          required maxLength={2000} value={about} onChange={(e) => setAbout(e.target.value)} />
      </div>

      {error && <p className="form-error" role="alert">{error}</p>}

      <button type="submit" className="btn-primary form-submit">Send request</button>
      <p style={{ marginTop: 16, marginBottom: 0 }}>
        Sending a request is not a booking. Nothing is charged until I say yes.
      </p>
    </form>
  )
}
