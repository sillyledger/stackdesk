import type { Metadata } from 'next'
import { CONTACT_EMAIL } from '../lib/site'

export const metadata: Metadata = {
  title: 'Refund policy',
  description: 'How refunds work for Stackdesk listing fees and sponsor spots.',
}

export default function RefundPolicyPage() {
  return (
    <div className="page">
      <a href="/" className="back-link">← Back to directory</a>

      <h1>Refund policy</h1>
      <p className="page-subtitle">Last updated: December 2026</p>

      <p>
        You can ask for a refund within 14 days of any payment to Stackdesk. We
        refund in full, with no conditions. This covers the $5 listing fee and
        the $49 sponsor spot.
      </p>

      <p>
        If we decline your tool or your sponsor card, we refund you in full,
        whenever that happens.
      </p>

      <p>
        To ask for a refund, email{' '}
        <a href={`mailto:${CONTACT_EMAIL}`} className="inline">{CONTACT_EMAIL}</a>{' '}
        and tell us the email address you paid with. You can also contact
        Paddle.com, our reseller and Merchant of Record, who handle returns, at{' '}
        <a href="https://paddle.net" className="inline" target="_blank" rel="noopener noreferrer">paddle.net</a>.
      </p>

      <p>If your sponsor card is live when we process a refund, we take it down.</p>

      <p>
        Refunds go back to the original payment method. How long they take to
        arrive depends on your bank or card provider.
      </p>

      <p>Requests made after 14 days are looked at case by case.</p>
    </div>
  )
}
