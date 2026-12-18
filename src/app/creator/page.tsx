import Point7 from '../components/Point7'
import ToolIcon from '../components/ToolIcon'
import { CONTACT_EMAIL, PARENT_NAME, PARENT_URL, SITE_URL } from '../lib/site'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: { canonical: '/creator' },
  title: 'About the Creator: Pieter Borremans',
  description:
    'Stackdesk was created by Pieter Borremans, a software founder and writer based in Taichung, Taiwan and London, UK. He builds small products on his own under Point7 and writes about it on three blogs.',
}

// ─── Person schema (JSON-LD) ───
// Invisible on the page. Tells Google "this page is about a specific person,"
// their role, and their other verified profiles (sameAs).
const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Pieter Borremans',
  url: `${SITE_URL}/creator`,
  image: 'https://www.indiehacker.blog/Pieter-Borremans-founder.jpeg',
  description:
    'Software founder and writer based in Taichung, Taiwan and London, UK. Builds TWO Docs, Study Brew and Sorano under Point7, keeps a graveyard of dead projects at SourToast, and writes on Indiehacker.blog, pieter.tw and pieterborremans.com.',
  '@id': 'https://ryokagroup.com/founder#pieter',
  givenName: 'Pieter',
  familyName: 'Borremans',
  jobTitle: 'Writer, Content Creator, Founder',
  birthPlace: { '@type': 'Place', name: 'Indonesia' },
  nationality: { '@type': 'Country', name: 'Belgium' },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'KdG University College',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Antwerp',
      addressCountry: 'BE',
    },
  },
  homeLocation: [
    { '@type': 'Place', name: 'Taichung, Taiwan' },
    { '@type': 'Place', name: 'London, United Kingdom' },
  ],
  worksFor: [
    {
      '@type': 'Organization',
      '@id': 'https://ryokagroup.com/#organization',
      name: 'Ryoka Group',
      url: 'https://ryokagroup.com',
    },
    {
      '@type': 'Organization',
      '@id': 'https://point7.be/#organization',
      name: PARENT_NAME,
      url: PARENT_URL,
      parentOrganization: {
        '@type': 'Organization',
        '@id': 'https://ryokagroup.com/#organization',
        name: 'Ryoka Group',
        url: 'https://ryokagroup.com',
      },
    },
  ],
  sameAs: [
    'https://ryokagroup.com/founder',
    'https://ryokagroup.com',
    PARENT_URL,
    'https://echoroom.xyz/about',
    'https://www.indiehacker.blog',
    'https://pieter.tw',
    'https://www.pieterborremans.com',
    'https://www.linkedin.com/in/pieterborremans/',
    'https://github.com/sillyledger',
    'https://www.pinterest.com/borremanspieter/',
    'https://www.f6s.com/member/pieterborremans',
  ],
}

const FACTS = [
  { label: 'Born', value: 'Jakarta' },
  { label: 'Raised', value: 'Brussels' },
  { label: 'Lived', value: 'SF, Shenzhen, London' },
  { label: 'Now', value: 'Taichung · London' },
]

const BUILDING = [
  { name: 'TWO Docs', host: 'two.so', url: 'https://two.so', text: 'Docs for bloggers and small teams, with a built-in split-view screen.' },
  { name: 'Study Brew', host: 'studybrew.co', url: 'https://studybrew.co', text: 'An English-learning app and audio stories. Tap a word while reading, save it, review it later. I record every story myself.' },
  { name: 'Sorano', host: 'sorano.space', url: 'https://sorano.space', text: 'A public roadmap tool for indie founders.' },
  { name: 'SourToast', host: 'sourtoast.xyz', url: 'https://sourtoast.xyz', text: 'A graveyard for my dead projects.' },
]

const WRITING = [
  { title: 'Indiehacker.blog', host: 'indiehacker.blog', url: 'https://www.indiehacker.blog', text: 'Building software alone, and how it feels.' },
  { title: 'pieter.tw', host: 'pieter.tw', url: 'https://pieter.tw', text: 'Life in Taiwan as an expat.' },
  { title: 'pieterborremans.com', host: 'pieterborremans.com', url: 'https://www.pieterborremans.com', text: 'Content, creativity and starting over.' },
]

const ELSEWHERE = [
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/pieterborremans/' },
  { label: 'Pinterest', url: 'https://www.pinterest.com/borremanspieter/' },
  { label: 'F6S', url: 'https://www.f6s.com/member/pieterborremans' },
  { label: 'GitHub', url: 'https://github.com/sillyledger' },
]

export default function CreatorPage() {
  return (
    <div className="with-rail">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      <div className="creator">
        <a href="/" className="back-link">← Back to directory</a>

        <div className="creator-hero">
          <img
            src="https://www.indiehacker.blog/Pieter-Borremans-founder.jpeg"
            alt="Pieter Borremans, founder of Point7 and creator of Stackdesk"
            className="creator-photo"
            decoding="async"
            width={112}
            height={112}
          />
          <div>
            <div className="section-label creator-accent">About the creator</div>
            <h1>Hi, I&apos;m Pieter.</h1>
          </div>
        </div>

        <p className="creator-lede">
          I&apos;m a software founder and writer based in Taichung, Taiwan and London, UK. I build small
          products on my own, and Stackdesk is one of them.
        </p>
        <p className="creator-text">
          I was born in Jakarta and grew up in Brussels. I&apos;ve since lived in San
          Francisco, Shenzhen and London, and I&apos;m now learning Traditional Chinese
          in Taichung.
        </p>
        <p className="creator-text">
          I started my first business at 22 and sold it years later. After that I
          worked on business and digital strategy and coached other founders. Now I
          build my own software and write about what it&apos;s like to do that alone.
        </p>
        <p className="creator-text">
          Everything I make sits under <Point7 />, my home for independent software,
          educational media and a few internet experiments.
        </p>

        <dl className="facts">
          {FACTS.map((f) => (
            <div className="fact" key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>

        <h2 className="creator-h2">What I&apos;m building</h2>
        <p className="creator-sub">The products I work on most.</p>
        <div className="build-grid">
          {BUILDING.map((b) => (
            <a key={b.name} href={b.url} className="build-card" target="_blank" rel="noopener noreferrer">
              <div className="build-head">
                <ToolIcon name={b.name} />
                <div>
                  <div className="card-name">{b.name}</div>
                  <div className="mono-url">{b.host}</div>
                </div>
              </div>
              <p>{b.text}</p>
            </a>
          ))}
        </div>

        <h2 className="creator-h2">Writing</h2>
        <p className="creator-sub">Three blogs, each with its own subject.</p>
        <div className="write-list">
          {WRITING.map((w) => (
            <a key={w.title} href={w.url} className="write-row" target="_blank" rel="noopener noreferrer">
              <div>
                <div className="card-name">{w.title}</div>
                <p>{w.text}</p>
              </div>
              <span className="mono-url">{w.host}</span>
            </a>
          ))}
        </div>

        <h2 className="creator-h2">Find me elsewhere</h2>
        <div className="chips">
          {ELSEWHERE.map((e) => (
            <a key={e.label} href={e.url} className="chip" target="_blank" rel="noopener">
              {e.label}
            </a>
          ))}
        </div>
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
            <li><a href="/submit">Submit a tool</a></li>
            <li><a href="/advertise">Advertise</a></li>
            <li><a href="/about">About Stackdesk</a></li>
          </ul>
        </div>
      </aside>
    </div>
  )
}
