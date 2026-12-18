import type { Metadata } from 'next'
import { CONTACT_EMAIL } from '../lib/site'

export const metadata: Metadata = {
  alternates: { canonical: '/refund-policy' },
  title: 'Refund policy',
  description: 'How refunds work for the Stackdesk sponsor spot.',
}

export default function RefundPolicyPage() {
  return (
    <div className="page">
      <a href="/" className="back-link">← Back to directory</a>

      <h1>Refund policy</h1>
      <p className="page-subtitle">Last updated: December 2026</p>

      <p>
        Listing on Stackdesk is free, so there is nothing to refund. The sponsor
        spot is $49 for 30 days, arranged by email and paid by invoice after I
        approve your product. If I decline your product, you pay nothing. You can
        ask for a refund within 14 days of paying an invoice, and I refund it in
        full to the account you paid from. Email{' '}
        <a href={`mailto:${CONTACT_EMAIL}`} className="inline">{CONTACT_EMAIL}</a>.
      </p>
    </div>
  )
}
