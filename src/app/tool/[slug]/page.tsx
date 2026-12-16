import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import ToolIcon from '../../components/ToolIcon'
import ToolCard from '../../components/ToolCard'
import { getEntries, entryCategories } from '../../lib/directory'
import { categoryLabel, categorySlug } from '../../lib/categories'
import { entryFlags } from '../../lib/categoryList'
import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from '../../lib/site'

export async function generateStaticParams() {
  return (await getEntries()).map((e) => ({ slug: e.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const entries = await getEntries()
  const entry = entries.find((e) => e.slug === params.slug)
  if (!entry) return { title: 'Tool not found' }

  const description =
    entry.one_liner || `${entry.name} in the ${SITE_NAME} software directory.`
  const url = `${SITE_URL}/tool/${entry.slug}`
  return {
    title: entry.name,
    description,
    alternates: { canonical: url },
    openGraph: { title: `${entry.name} — ${SITE_NAME}`, description, url, type: 'website' },
  }
}

export default async function ToolPage({
  params,
}: {
  params: { slug: string }
}) {
  const entries = await getEntries()
  const entry = entries.find((e) => e.slug === params.slug)
  if (!entry) notFound()

  const cats = entryCategories(entry)
  const flags = entryFlags(entry)

  const similar = entries
    .filter(
      (e) =>
        e.slug !== entry.slug &&
        entryCategories(e).some((c) => cats.includes(c))
    )
    .slice(0, 6)

  const rel =
    entry.type === 'affiliate'
      ? 'sponsored nofollow noopener noreferrer'
      : 'noopener noreferrer'

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: entry.name,
    description: entry.long_description || entry.one_liner || undefined,
    applicationCategory: cats[0] || undefined,
    url: entry.url || undefined,
  }

  const mailto = (subject: string, body: string) =>
    `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  const claimHref = mailto(
    `Claim / verify: ${entry.name}`,
    `I'd like to claim and get verified as the owner of ${entry.name} on ${SITE_NAME}.`
  )
  const reportHref = mailto(
    `Correction: ${entry.name}`,
    `Something looks off on the ${entry.name} page:\n\n`
  )

  const paragraphs = (entry.long_description || '')
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <Link href="/" className="back-link">← Back to directory</Link>

      <div className="tool-layout">
        <div>
          <div className="tool-head">
            <ToolIcon name={entry.name} large />
            <h1>{entry.name}</h1>
          </div>

          <p className="tool-oneliner">{entry.one_liner || ''}</p>

          <div className="tag-row">
            {cats.map((c) => (
              <Link key={c} href={`/category/${categorySlug(c)}`} className="category-tag">
                {categoryLabel(c)}
              </Link>
            ))}
            {flags.free_tier && <span className="category-tag">Free tier</span>}
            {flags.open_source && <span className="category-tag">Open source</span>}
            {entry.type === 'ryoka' && <span className="label-made">Made by us</span>}
            {entry.type === 'affiliate' && <span className="label-affiliate">Affiliate</span>}
          </div>

          {paragraphs.length > 0 && (
            <section className="tool-about">
              <div className="section-label">About {entry.name}</div>
              {paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </section>
          )}

          {similar.length > 0 && (
            <section>
              <div className="section-label">Similar tools</div>
              <div className="grid">
                {similar.map((e) => (
                  <ToolCard key={e.id} entry={e} />
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="tool-panel">
          {entry.url && (
            <>
              <a className="btn-primary" href={entry.url} target="_blank" rel={rel}>
                Visit website ↗
              </a>
              <div className="divider" />
            </>
          )}
          <div className="panel-label">Own this tool?</div>
          <a className="panel-link" href={claimHref}>Claim / get verified →</a>
          <div className="divider" />
          <div className="panel-label">Something look off?</div>
          <a className="panel-link" href={reportHref}>Let us know →</a>
        </aside>
      </div>
    </>
  )
}
