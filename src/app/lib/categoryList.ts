import { DirectoryEntry, entryCategories } from './directory'
import { categoryLabel, categorySlug } from './categories'

export interface CategoryItem {
  /** Raw category value as stored in Ryoka OS (what the submit API expects). */
  name: string
  label: string
  slug: string
  count: number
}

/** Build the category list (with counts) from live directory data. */
export function buildCategoryList(entries: DirectoryEntry[]): CategoryItem[] {
  const counts = new Map<string, number>()
  entries.forEach((e) => {
    new Set(entryCategories(e)).forEach((c) =>
      counts.set(c, (counts.get(c) || 0) + 1)
    )
  })
  return Array.from(counts.entries())
    .map(([name, count]) => ({
      name,
      label: categoryLabel(name),
      slug: categorySlug(name),
      count,
    }))
    .sort((a, b) => a.label.localeCompare(b.label))
}
