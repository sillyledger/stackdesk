import type { Metadata } from 'next'
import RailLayout from '../components/RailLayout'
import ReviewForm from './ReviewForm'
import { SITE_URL } from '../lib/site'

const title = 'Get your tool reviewed · Stackdesk'
const description = 'Paid, honest tool reviews on a build-log blog, written after a week of real use.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: `${SITE_URL}/get-reviewed` },
  openGraph: { title, description, url: `${SITE_URL}/get-reviewed`, type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
}

const OFFER = [
  'One 800–1,200 word review on my blog, written from real use',
  'An honest take, strengths and weak spots',
  'Screenshots from my own setup',
  'Your link in the post, dofollow, permanent',
  'The post is marked as sponsored',
]

const NEED = [
  'A week of full product access, free of charge',
  'A product that fits developers, founders or creators',
  'A link you want in the post',
]

const WONT = [
  'Review a tool I haven’t used',
  'Let you edit my opinion',
  'Publish without the sponsored label',
]

const STEPS = [
  { n: '01', title: 'Send a request', text: 'Tell me what the product does and where to try it.' },
  { n: '02', title: 'I decide', text: 'You hear back within a few days, yes or no.' },
  { n: '03', title: 'I test it', text: 'A week of real use on a real project.' },
  { n: '04', title: 'It goes live', text: 'The review publishes on the blog.' },
]

const FAQ = [
  { q: 'Will the review be positive?', a: 'Only if the product earns it. I write what I find, including what annoyed me.' },
  { q: 'Is it labeled as sponsored?', a: 'Always. The post carries a sponsored label at the top.' },
  { q: 'Can I see it before it goes live?', a: 'You can check facts like pricing and feature names. You can’t change my opinion.' },
  { q: 'How long does it stay up?', a: 'The review stays on the blog.' },
  { q: 'Do you do affiliate-only deals?', a: 'No. The review is a paid sponsored post, whether or not I also use an affiliate link.' },
  { q: 'What if you say no?', a: 'Then nothing is charged and you owe nothing. I turn down products that don’t fit.' },
]

export default function GetReviewedPage() {
  return (
    <RailLayout rail={<></>}>
      <h1>Get your tool reviewed.</h1>
      <p className="page-subtitle">
        I use your product for a week while building a real project, then write an honest review
        on my blog. I turn down most requests.
      </p>
      <div className="hero-actions">
        <a className="btn-primary" href="#request">Request a review</a>
        <span className="hero-note">$350 · one review · stays live</span>
      </div>

      <div className="offer-card">
        <div className="card-name">Blog review</div>
        <div className="price">
          $350 <span className="price-note">one time</span>
        </div>
        <a className="btn-primary" href="#request">Request this review</a>
        <ul className="bullets bullets-plus">
          {OFFER.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </div>

      <h2>Where it runs</h2>
      <div className="info-card">
        <p>
          Reviews are published on my build-log blog, next to the posts about what I&apos;m
          building. Read how I write them before you ask for one.
        </p>
        <a
          className="btn-secondary"
          href="https://www.pieterborremans.com/sponsored-posts"
          target="_blank"
          rel="noopener"
        >
          See the blog
        </a>
      </div>

      <h2>Good to know</h2>
      <div className="two-cards">
        <div className="info-card">
          <div className="card-name">What I need</div>
          <ul className="bullets bullets-plus">
            {NEED.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
        <div className="info-card">
          <div className="card-name">What I won&apos;t do</div>
          <ul className="bullets bullets-minus">
            {WONT.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
      </div>

      <h2>How it works</h2>
      <div className="steps steps-4">
        {STEPS.map((s) => (
          <div key={s.n} className="step">
            <div className="step-num">{s.n}</div>
            <div className="card-name">{s.title}</div>
            <p>{s.text}</p>
          </div>
        ))}
      </div>

      <h2 id="request">Request a review</h2>
      <ReviewForm />

      <h2>Questions</h2>
      <div className="faq">
        {FAQ.map((f) => (
          <details key={f.q} className="faq-item">
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </RailLayout>
  )
}
