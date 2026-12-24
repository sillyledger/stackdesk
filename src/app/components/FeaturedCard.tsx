import Link from 'next/link'
import { sponsor } from '../lib/sponsor'

/** First card in the homepage grid. Reads the same `sponsor` as the right-column card. */
export default function FeaturedCard() {
  if (!sponsor) {
    return (
      <Link href="/advertise" className="card featured-card featured-ad">
        <div className="card-name">Put your tool here</div>
        <p className="card-oneliner">
          The first card on the homepage, plus the right column on every page. $49 for 30 days.
        </p>
        <span className="featured-button">Get this spot →</span>
      </Link>
    )
  }

  return (
    <div className="card featured-card featured-sponsor">
      <div className="card-header">
        <span className="tool-icon" aria-hidden="true">
          {sponsor.logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={sponsor.logo} alt="" />
          ) : (
            sponsor.name.charAt(0).toUpperCase()
          )}
        </span>
        <div className="card-name">{sponsor.name}</div>
      </div>
      <p className="card-oneliner">{sponsor.description}</p>
      <div className="card-footer">
        <span className="label-sponsored">Sponsored</span>
      </div>
      <a
        className="btn-primary"
        href={sponsor.url}
        target="_blank"
        rel="sponsored noopener"
      >
        Visit ↗
      </a>
    </div>
  )
}
