import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import ToolCard from '../../components/ToolCard'
import RailLayout from '../../components/RailLayout'
import { getEntries, entryCategories } from '../../lib/directory'
import { buildCategoryList } from '../../lib/categoryList'
import { SITE_NAME, SITE_URL } from '../../lib/site'

export async function generateStaticParams() {
  return buildCategoryList(await getEntries()).map((c) => ({ slug: c.slug }))
}

async function load(slug: string) {
  const entries = await getEntries()
  const category = buildCategoryList(entries).find((c) => c.slug === slug)
  if (!category) return null
  return {
    category,
    tools: entries.filter((e) => entryCategories(e).includes(category.name)),
  }
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const data = await load(params.slug)
  if (!data) return { title: 'Category not found' }

  const title = data.category.label
  const description = `${data.category.label} tools in the ${SITE_NAME} directory.`
  const url = `${SITE_URL}/category/${params.slug}`
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title: `${title} — ${SITE_NAME}`, description, url, type: 'website' },
  }
}

export default async function CategoryPage({
  params,
}: {
  params: { slug: string }
}) {
  const data = await load(params.slug)
  if (!data) notFound()
  const { category, tools } = data

  return (
    <RailLayout>
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Browse</Link>
        <span className="sep">/</span>
        <span className="here">{category.label}</span>
      </nav>

      <h1>{category.label}</h1>
      <p className="count" style={{ marginTop: 12 }}>
        Showing {tools.length} {tools.length === 1 ? 'tool' : 'tools'}
      </p>

      <div className="grid">
        {tools.map((e) => (
          <ToolCard key={e.id} entry={e} />
        ))}
      </div>
    </RailLayout>
  )
}
