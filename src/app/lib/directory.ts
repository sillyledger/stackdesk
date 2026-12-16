import { cache } from 'react'

export const API_URL = 'https://client.ryoka.xyz/api/public/directory'

export interface DirectoryEntry {
  id: string
  name: string
  category: string
  categories: string[] | null
  one_liner: string
  long_description: string | null
  url: string
  type: 'ryoka' | 'affiliate' | 'neutral'
  show_on_directory: boolean
  slug: string
}

export function entryCategories(entry: DirectoryEntry): string[] {
  if (entry.categories && entry.categories.length > 0) return entry.categories
  if (entry.category) return [entry.category]
  return []
}

// One fetch per request: React cache() lets the layout, page, metadata and
// JSON-LD share the result. The fetch itself is revalidated every 60s as a safety net,
// and on demand via POST /api/revalidate (tag: 'directory').
// On failure we throw (rather than return []) so Next keeps serving the last
// good static page instead of caching an empty directory.
export const getEntries = cache(async (): Promise<DirectoryEntry[]> => {
  const res = await fetch(API_URL, {
    next: { revalidate: 60, tags: ['directory'] },
  })
  if (!res.ok) throw new Error(`Directory API responded ${res.status}`)
  const data = await res.json()
  if (!Array.isArray(data)) throw new Error('Directory API returned a non-array')
  return data.filter((e: DirectoryEntry) => e.show_on_directory)
})
