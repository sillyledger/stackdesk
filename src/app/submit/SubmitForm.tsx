'use client'

import { useState } from 'react'
import { EMAIL_MAX_LENGTH, isValidEmail } from '../lib/email'

const SHORT_DESCRIPTION_LIMIT = 100
// Same-origin server route; it forwards to Ryoka OS (browser CORS is blocked).
const SUBMIT_URL = '/api/submit'

export default function SubmitForm({
  categories: categoryOptions,
}: {
  categories: { name: string; label: string }[]
}) {
  const [name, setName] = useState('')
  const [shortDescription, setShortDescription] = useState('')
  const [longDescription, setLongDescription] = useState('')
  const [url, setUrl] = useState('')
  const [email, setEmail] = useState('')
  const [honeypot, setHoneypot] = useState('')
  // Order matters: the first category selected is the primary one.
  const [categories, setCategories] = useState<string[]>([])
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  function toggleCategory(cat: string) {
    setCategories((prev) => {
      if (prev.includes(cat)) {
        return prev.filter((c) => c !== cat)
      }
      if (prev.length >= 3) {
        return prev
      }
      return [...prev, cat]
    })
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')

    if (!name.trim() || !shortDescription.trim() || !url.trim()) {
      setError('Brand name, short description, and website URL are required.')
      return
    }
    if (!isValidEmail(email.trim())) {
      setError('Enter a valid email address.')
      return
    }
    if (categories.length === 0) {
      setError('Pick at least one category.')
      return
    }

    setSubmitting(true)
    try {
      const res = await fetch(SUBMIT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          one_liner: shortDescription.trim(),
          long_description: longDescription.trim(),
          url: url.trim(),
          contact_email: email.trim(),
          categories,
          company_website: honeypot,
        }),
      })

      if (!res.ok) {
        const data = await res.json().catch(() => null)
        setError(data?.error || 'Something went wrong. Please try again.')
        setSubmitting(false)
        return
      }

      setSubmitted(true)
    } catch {
      setError('Could not reach the server. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="page">
        <a href="/" className="back-link">← Back to directory</a>
        <h1>Thanks, got it</h1>
        <p>I review every submission by hand and add the tools that fit.</p>
      </div>
    )
  }

  return (
    <div className="page">
      <a href="/" className="back-link">← Back to directory</a>

      <h1>Submit a tool</h1>
      <p className="page-subtitle">
        Free to list. Know a tool that belongs here? Tell us about it below.
      </p>

      <form className="submit-form" onSubmit={handleSubmit}>
        <div
          aria-hidden="true"
          style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}
        >
          <input
            type="text"
            name="company_website"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="name">Brand name</label>
          <input
            id="name"
            className="form-input"
            type="text"
            placeholder="e.g. Linear"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="shortDescription">
            Short description
            <span className="form-hint">
              {shortDescription.length}/{SHORT_DESCRIPTION_LIMIT}, shown on the directory card
            </span>
          </label>
          <input
            id="shortDescription"
            className="form-input"
            type="text"
            placeholder="One line on what it does"
            maxLength={SHORT_DESCRIPTION_LIMIT}
            value={shortDescription}
            onChange={(e) => setShortDescription(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="longDescription">
            Long description
            <span className="form-hint">shown on the tool's own page</span>
          </label>
          <textarea
            id="longDescription"
            className="form-input form-textarea"
            placeholder="What it does, who it's for, what makes it worth listing"
            value={longDescription}
            onChange={(e) => setLongDescription(e.target.value)}
          />
          <span className="form-hint">
            Leave out links and pricing. We may{' '}
            <a href="/terms#editing-listings" className="inline" target="_blank">edit descriptions</a>.
          </span>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="url">
            Website URL
            <span className="form-hint">include https://</span>
          </label>
          <input
            id="url"
            className="form-input"
            type="url"
            placeholder="https://example.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="email">
            Your email
            <span className="form-hint">We use this to reply about your submission.</span>
          </label>
          <input
            id="email"
            className="form-input"
            type="email"
            required
            autoComplete="email"
            maxLength={EMAIL_MAX_LENGTH}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label">
            Categories
            <span className="form-hint">
              pick up to 3, and the first one you pick is the primary category
            </span>
          </label>
          <div className="form-pills">
            {categoryOptions.map(({ name: cat, label }) => {
              const selected = categories.includes(cat)
              const isPrimary = selected && categories[0] === cat
              const disabled = !selected && categories.length >= 3
              return (
                <button
                  key={cat}
                  type="button"
                  className={`form-pill${selected ? ' active' : ''}`}
                  disabled={disabled}
                  onClick={() => toggleCategory(cat)}
                >
                  {label}
                  {isPrimary && <span className="primary-tag"> · primary</span>}
                </button>
              )
            })}
          </div>
        </div>

        {error && <p className="form-error">{error}</p>}

        <button type="submit" className="btn-primary form-submit" disabled={submitting}>
          {submitting ? 'Submitting...' : 'Submit for review'}
        </button>
      </form>
    </div>
  )
}
