import Link from 'next/link'
import { sponsor, type Sponsor } from '../lib/sponsor'

export default function SponsorCard({
  item = sponsor,
  label,
  preview = false,
}: {
  item?: Sponsor | null
  /** Overrides the default "Sponsor" / "Sponsored" label. */
  label?: string
  /** Render the Visit button as plain text (sample card). */
  preview?: boolean
}) {
  const heading = label ?? (item ? 'Sponsored' : 'Sponsor')

  if (!item) {
    return (
      <div>
        <div className="section-label">{heading}</div>
        <Link href="/advertise" className="sponsor-card">
          <div className="sponsor-head">
            <span className="tool-icon sponsor-icon" aria-hidden="true">+</span>
            <span className="sponsor-name">Sponsor this spot</span>
          </div>
          <p>Your tool, in front of people choosing software for their stack. $49 for 30 days.</p>
          <span className="btn-primary">See how it works →</span>
        </Link>
      </div>
    )
  }

  return (
    <div>
      <div className="section-label">{heading}</div>
      <div className="sponsor-card">
        <div className="sponsor-head">
          <span className="tool-icon sponsor-icon" aria-hidden="true">
            {item.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={item.logo} alt="" />
            ) : (
              item.name.charAt(0).toUpperCase()
            )}
          </span>
          <span className="sponsor-name">{item.name}</span>
        </div>
        <p>{item.description}</p>
        {preview ? (
          <span className="btn-primary">Visit ↗</span>
        ) : (
          <a
            className="btn-primary"
            href={item.url}
            target="_blank"
            rel="sponsored noopener"
          >
            Visit ↗
          </a>
        )}
      </div>
    </div>
  )
}
