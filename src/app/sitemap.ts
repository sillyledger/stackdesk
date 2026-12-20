import type { MetadataRoute } from 'next'

import { getEntries } from './lib/directory'
import { buildCategoryList } from './lib/categoryList'
import { SITE_URL } from './lib/site'

type Item = MetadataRoute.Sitemap[number]

const STATIC_ROUTES: { path: string; priority: number; changeFrequency: Item['changeFrequency'] }[] = [
  { path: '', priority: 1.0, changeFrequency: 'daily' },
  { path: '/categories', priority: 0.8, changeFrequency: 'daily' },
  { path: '/submit', priority: 0.5, changeFrequency: 'monthly' },
  { path: '/advertise', priority: 0.5, changeFrequency: 'monthly' },
  { path: '/get-reviewed', priority: 0.5, changeFrequency: 'monthly' },
  { path: '/about', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/creator', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/contact', priority: 0.5, changeFrequency: 'yearly' },
  { path: '/affiliate-disclosure', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/privacy', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/terms', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/refund-policy', priority: 0.3, changeFrequency: 'yearly' },
]

// Reads the same tagged, cached fetch as the pages (getEntries → tag
// 'directory'), so POST /api/revalidate refreshes this sitemap too.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries = await getEntries()
  const lastModified = new Date()

  const pages: Item[] = STATIC_ROUTES.map((r) => ({
    url: `${SITE_URL}${r.path}`,
    lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }))

  const categories: Item[] = buildCategoryList(entries).map((c) => ({
    url: `${SITE_URL}/category/${c.slug}`,
    lastModified,
    changeFrequency: 'daily',
    priority: 0.7,
  }))

  const toolSlugs = Array.from(new Set(entries.map((e) => e.slug).filter(Boolean)))
  const tools: Item[] = toolSlugs.map((slug) => ({
    url: `${SITE_URL}/tool/${slug}`,
    lastModified,
    changeFrequency: 'weekly',
    priority: 0.6,
  }))

  return [...pages, ...categories, ...tools]
}
