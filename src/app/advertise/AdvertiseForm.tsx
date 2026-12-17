'use client'

import { useEffect, useState } from 'react'
import { CONTACT_EMAIL } from '../lib/site'

const DESCRIPTION_LIMIT = 120
const MONTHS_AHEAD = 6

export default function AdvertiseForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [product, setProduct] = useState('')
  const [website, setWebsite] = useState('')
  const [description, setDescription] = useState('')
  const [month, setMonth] = useState('')
  // Built after mount so the list is never stale in the static page.
  const [months, setMonths] = useState<string[]>([])

  useEffect(() => {
    const now = new Date()
    setMonths(
      Array.from({ length: MONTHS_AHEAD }, (_, i) =>
        new Date(now.getFullYear(), now.getMonth() + i, 1).toLocaleDateString('en', {
          month: 'long',
          year: 'numeric',
        })
      )
    )
  }, [])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const body = [
      `Your name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Product name: ${product.trim()}`,
      `Website: ${website.trim()}`,
      `Description for the card: ${description.trim()}`,
      `Month you want: ${month}`,
    ].join('\n')
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      `Sponsor enquiry: ${product.trim()}`
    )}&body=${encodeURIComponent(body)}`
  }

  return (
    <form className="form-box" onSubmit={handleSubmit}>
      <div className="form-group">
        <label className="form-label" htmlFor="ad-name">Your name</label>
        <input id="ad-name" className="form-input" type="text" required autoComplete="name"
          value={name} onChange={(e) => setName(e.target.value)} />
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="ad-email">Email</label>
        <input id="ad-email" className="form-input" type="email" required autoComplete="email"
          value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="ad-product">Product name</label>
        <input id="ad-product" className="form-input" type="text" required
          value={product} onChange={(e) => setProduct(e.target.value)} />
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="ad-website">Website</label>
        <input id="ad-website" className="form-input" type="url" required
          value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="ad-description">
          Description for the card
          <span className="form-hint">Up to {DESCRIPTION_LIMIT} characters</span>
        </label>
        <textarea id="ad-description" className="form-input form-textarea" style={{ minHeight: 96 }}
          required maxLength={DESCRIPTION_LIMIT}
          value={description} onChange={(e) => setDescription(e.target.value)} />
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="ad-month">Month you want</label>
        <select id="ad-month" className="form-input" required
          value={month} onChange={(e) => setMonth(e.target.value)}>
          <option value="" />
          {months.map((m) => (
            <option key={m} value={m}>{m}</option>
          ))}
        </select>
      </div>

      <button type="submit" className="btn-primary form-submit">Send enquiry</button>
    </form>
  )
}
