import type { Metadata } from 'next'
import Point7 from '../components/Point7'

export const metadata: Metadata = {
  title: 'About',
  description: 'What Stackdesk is, and how it relates to Point7.',
}

export default function AboutPage() {
  return (
    <div className="page">
      <a href="/" className="back-link">← Back to directory</a>

      <h1>About Stackdesk</h1>
      <p className="page-subtitle">A curated directory of software, services, and platforms.</p>

      <p>
        Stackdesk is a public directory of tools worth knowing about, including editors,
        note apps, hosting, productivity software, and more, organized by
        category with quick, no-nonsense descriptions. The goal is simple: help
        you find the right tool for your stack without wading through noise.
      </p>

      <h2>How it relates to Point7</h2>
      <p>
        Stackdesk is a project by{' '}
        <Point7 />.
        Some of the tools featured here are Point7&apos;s own products, and we surface
        them prominently. That's by design, and we think it's better to be
        upfront about it than to pretend otherwise. Everything else is included
        because we think it's genuinely useful.
      </p>

      <h2>How entries work</h2>
      <p>
        We don&apos;t do star ratings. Paid placement is limited to one clearly
        labelled sponsor card, and no payment changes how tools are ordered or
        ranked. We plan to charge a one-time fee to list a tool. Entries are
        either tools we build, tools we recommend, or tools we&apos;ve included
        for coverage. Where a link is an affiliate link, we say so. See our{' '}
        <a href="/affiliate-disclosure" className="inline">affiliate disclosure</a>{' '}
        for details.
      </p>

      <h2>Contact</h2>
      <p>
        Questions, corrections, or want your tool listed? Email us at{' '}
        <a href="mailto:p@point7.be" className="inline">p@point7.be</a>.
      </p>
    </div>
  )
}
