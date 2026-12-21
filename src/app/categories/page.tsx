import type { Metadata } from 'next'
import Link from 'next/link'
import { getEntries } from '../lib/directory'
import { buildCategoryList } from '../lib/categoryList'
import CategoryGrid from '../components/CategoryGrid'
import { SITE_NAME, SITE_URL } from '../lib/site'

const title = 'All categories'
const description = `Browse the full ${SITE_NAME} directory by category.`

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/categories` },
  openGraph: {
    title: `${title}: ${SITE_NAME}`,
    description,
    url: `${SITE_URL}/categories`,
    type: 'website',
  },
}

export default async function CategoriesPage() {
  const categories = buildCategoryList(await getEntries())

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: categories.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${SITE_URL}/category/${c.slug}`,
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Browse</Link>
        <span className="sep">/</span>
        <span className="here">Categories</span>
      </nav>

      <h1>All categories</h1>
      <CategoryGrid categories={categories} />
    </>
  )
}
