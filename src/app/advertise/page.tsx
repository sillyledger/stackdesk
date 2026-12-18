import type { Metadata } from 'next'
import Link from 'next/link'
import RailLayout from '../components/RailLayout'
import SponsorCard from '../components/SponsorCard'
import AdvertiseForm from './AdvertiseForm'
import { SITE_NAME, SITE_URL, SPONSOR_CHECKOUT_URL } from '../lib/site'

const title = `Advertise on ${SITE_NAME}`
const description = 'Put your tool in the sponsor spot on every page of the directory.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: `${SITE_URL}/advertise` },
  openGraph: { title, description, url: `${SITE_URL}/advertise`, type: 'website' },
}

const STEPS = [
  {
    n: '01',
    title: 'Pay',
    text: "Pay $49 through the secure checkout. Enter your tool's website at checkout.",
  },
  {
    n: '02',
    title: 'Send the details',
    text: 'Tell me about your product and which month you want your 30 days to start.',
  },
  {
    n: '03',
    title: 'Go live',
    text: 'I check the fit and set your card up by hand. If I decline, you get a full refund.',
  },
]

export default function AdvertisePage() {
  return (
    <RailLayout
      rail={
        <>
          <SponsorCard
            label="How it looks"
            preview
            item={{
              name: 'Your product',
              description: 'A short description of the sponsor goes here, up to 120 characters.',
              url: '#',
            }}
          />
          <div className="price-box">
            <div className="price">$49 for 30 days</div>
            <p>One-time payment, no renewal.</p>
            <a
              className="btn-primary"
              href={SPONSOR_CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Pay $49 sponsor spot
            </a>
            <a className="btn-secondary stacked-button" href="#enquiry">Send enquiry</a>
          </div>
        </>
      }
    >
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Browse</Link>
        <span className="sep">/</span>
        <span className="here">Advertise</span>
      </nav>

      <h1>Advertise on {SITE_NAME}</h1>
      <p className="page-subtitle">
        Put your tool in the sponsor spot on every page of the directory.
      </p>

      <h2>What you get</h2>
      <ul className="bullets">
        <li>
          A sponsor card at the top of the right column on the home page, every category page and
          every tool page.
        </li>
        <li>
          Your logo or initial, product name, a description of up to 120 characters, and a button
          to your site.
        </li>
        <li>A &quot;Sponsored&quot; label above the card.</li>
      </ul>

      <h2>How it works</h2>
      <div className="steps">
        {STEPS.map((s) => (
          <div key={s.n} className="step">
            <div className="step-num">{s.n}</div>
            <div className="card-name">{s.title}</div>
            <p>{s.text}</p>
          </div>
        ))}
      </div>

      <h2>Details</h2>
      <table className="details">
        <tbody>
          <tr><th scope="row">Price</th><td>$49, one-time</td></tr>
          <tr><th scope="row">Length</th><td>30 days, no automatic renewal</td></tr>
          <tr><th scope="row">Placement</th><td>Right column, all pages</td></tr>
          <tr><th scope="row">Refunds</th><td>Full refund if we decline</td></tr>
        </tbody>
      </table>

      <h2 id="enquiry">Send an enquiry</h2>
      <AdvertiseForm />
    </RailLayout>
  )
}
