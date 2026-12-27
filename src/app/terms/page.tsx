import Point7 from '../components/Point7'
import type { Metadata } from 'next'
import { CONTACT_EMAIL } from '../lib/site'

export const metadata: Metadata = {
  alternates: { canonical: '/terms' },
  title: 'Terms of Use',
  description: 'The terms governing your use of Stackdesk.',
}

export default function TermsPage() {
  return (
    <div className="page">
      <a href="/" className="back-link">← Back to directory</a>

      <h1>Terms of Use</h1>
      <p className="page-subtitle">Last updated: December 2026</p>

      <p>
        Stackdesk is a public software directory operated by <Point7 />. By accessing or
        using the site, you agree to these terms. If you don't agree, please
        don't use the site.
      </p>

      <h2>What Stackdesk is</h2>
      <p>
        Stackdesk lists software, services, and platforms with short descriptions
        and links. It's an informational directory. We don't sell the tools
        listed here, and we're not a party to any transaction between you and a
        third-party tool you find through us.
      </p>

      <h2>No warranty on listings</h2>
      <p>
        We try to keep entries accurate, but the information on Stackdesk is
        provided "as is," without warranties of any kind. Tools change their
        features, pricing, and availability without telling us. We don't
        guarantee that any listing is current, complete, or error-free, and a
        listing is not an endorsement or a guarantee of a tool's quality,
        security, or fitness for your needs. Do your own evaluation before
        relying on any tool.
      </p>

      <h2 id="editing-listings">Editing listings</h2>
      <p>
        We may edit, shorten or remove parts of a submitted description,
        including links, website addresses, pricing, AI model names, and
        anything outdated or irrelevant. We may do this before or after a
        listing is published, without notice. You remain responsible for the
        accuracy of the information you submit.
      </p>

      <h2>Third-party sites</h2>
      <p>
        Stackdesk links to third-party websites and services, some via affiliate
        links (see our{' '}
        <a href="/affiliate-disclosure" className="inline">Affiliate Disclosure</a>).
        We don't control those sites and aren't responsible for their content,
        terms, pricing, or how they handle your data. Your use of any linked
        site is governed by that site's own terms.
      </p>

      <h2>Payments and paid services</h2>
      <p>
        Listing a tool is free. Stackdesk has one paid service, a one-time $49
        payment for the sponsor spot, which shows one sponsor at a time, in the
        homepage grid and in the right column, for 30 days from the day it goes
        live. Prices are in US dollars. The sponsor is always labelled
        &quot;Sponsored&quot;, and no payment changes how the tools themselves
        are ordered or ranked.
      </p>
      <p>
        We approve the sponsor card before any invoice is sent. Payment is by
        invoice sent by email. If we decline the card, there is nothing to pay.
      </p>
      <p>
        Refunds are covered in our{' '}
        <a href="/refund-policy" className="inline">Refund policy</a>.
      </p>
      <p>
        Questions about payments? Email{' '}
        <a href={`mailto:${CONTACT_EMAIL}`} className="inline">{CONTACT_EMAIL}</a>.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, <Point7 /> and Stackdesk are not liable
        for any loss or damage arising from your use of the site or from any
        tool, service, or website you access through it. This includes decisions
        you make based on information found on Stackdesk.
      </p>

      <h2>Intellectual property</h2>
      <p>
        The Stackdesk name, design, and original content are the property of <Point7 />.
        Product names, logos, and trademarks belonging to the tools we list
        remain the property of their respective owners, and their appearance
        here does not imply any affiliation with or endorsement by them, except
        where a tool is a <Point7 /> product.
      </p>

      <h2>Acceptable use</h2>
      <p>
        Don't use Stackdesk to break the law, scrape or overload the site, or
        interfere with its operation. We may restrict access to anyone who
        misuses the site.
      </p>

      <h2>Changes</h2>
      <p>
        We may update these terms as the site evolves, and may change or remove
        listings at any time. The date at the top reflects the most recent
        change. Continued use of the site means you accept the current terms.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms? Email us at{' '}
        <a href={`mailto:${CONTACT_EMAIL}`} className="inline">{CONTACT_EMAIL}</a>.
      </p>
    </div>
  )
}
