import type { Metadata } from 'next'
import Point7 from '../components/Point7'
import { CONTACT_EMAIL } from '../lib/site'

export const metadata: Metadata = {
  alternates: { canonical: '/about' },
  title: 'About',
  description: 'What Stackdesk is, how it relates to Point7, and how entries work.',
}

const FACTS = [
  { label: 'Ratings', value: 'None' },
  { label: 'Sponsors', value: 'One at a time, labelled' },
  { label: 'Affiliate links', value: 'Always labelled' },
  { label: 'Made by', value: 'Point7' },
]

export default function AboutPage() {
  return (
    <div className="with-rail">
      <div className="creator">
        <a href="/" className="back-link">← Back to directory</a>

        <div className="section-label creator-accent">About</div>
        <h1>About Stackdesk</h1>

        <p className="creator-lede">
          A curated directory of software tools worth knowing about.
        </p>
        <p className="creator-text">
          It covers editors, note apps, hosting, productivity software and more, sorted
          by category with short, plain descriptions. I made it to help you find the
          right tool for your stack without digging through noise.
        </p>

        <dl className="facts">
          {FACTS.map((f) => (
            <div className="fact" key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>

        <h2 className="creator-h2">How it relates to Point7</h2>
        <p className="creator-text">
          Stackdesk is a <Point7 /> project. Some of the tools listed are my own
          products and they are marked &quot;Made by us&quot;. I would rather say that
          openly than pretend otherwise. Everything else is listed because I think it
          is useful.
        </p>

        <h2 className="creator-h2">How entries work</h2>
        <p className="creator-sub">Three kinds of tools, and clear rules for money.</p>
        <div className="write-list">
          <div className="write-row">
            <div>
              <div className="card-name">No star ratings</div>
              <p>Tools are not scored, and nothing is ranked by popularity.</p>
            </div>
          </div>
          <div className="write-row">
            <div>
              <div className="card-name">One sponsor at a time</div>
              <p>Paid placement is limited to one sponsor, shown in the homepage grid and the right column and always labelled &quot;Sponsored&quot;. Payment never changes how the tools themselves are ordered.</p>
            </div>
          </div>
          <div className="write-row">
            <div>
              <div className="card-name">Three kinds of entries</div>
              <p>Tools I build, tools I recommend, and tools included for coverage.</p>
            </div>
          </div>
          <div className="write-row">
            <div>
              <div className="card-name">Affiliate links</div>
              <p>
                Where a link is an affiliate link, it says so. Details are in the{' '}
                <a href="/affiliate-disclosure" className="inline">affiliate disclosure</a>.
              </p>
            </div>
          </div>
        </div>

        <h2 className="creator-h2">Contact</h2>
        <p className="creator-text">
          Questions, corrections, or want your tool listed? Email{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="inline">{CONTACT_EMAIL}</a>.
        </p>
      </div>

      <aside className="rail creator-rail">
        <div className="rail-box">
          <div className="section-label">Get in touch</div>
          <p>Questions, listings or ideas for Stackdesk.</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="inline mono-url-link">{CONTACT_EMAIL}</a>
        </div>
        <div className="rail-box">
          <div className="section-label">Also on Stackdesk</div>
          <ul className="rail-links">
            <li><a href="/creator">About the creator</a></li>
            <li><a href="/submit">Submit a tool</a></li>
            <li><a href="/affiliate-disclosure">Affiliate disclosure</a></li>
          </ul>
        </div>
      </aside>
    </div>
  )
}
