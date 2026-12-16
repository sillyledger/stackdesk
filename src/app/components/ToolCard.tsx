import Link from 'next/link'
import ToolIcon from './ToolIcon'
import { DirectoryEntry, entryCategories } from '../lib/directory'
import { categoryLabel, categorySlug } from '../lib/categories'

const MAX_TAGS = 2

export default function ToolCard({ entry }: { entry: DirectoryEntry }) {
  const cats = entryCategories(entry)
  const visibleCats = cats.slice(0, MAX_TAGS)
  const hiddenCats = cats.slice(MAX_TAGS)

  const externalRel =
    entry.type === 'affiliate'
      ? 'sponsored nofollow noopener noreferrer'
      : 'noopener noreferrer'

  return (
    <div className="card">
      <a
        className="card-link-overlay"
        href={`/tool/${entry.slug}`}
        aria-label={entry.name}
      />
      <div className="card-header">
        <ToolIcon name={entry.name} />
        <div className="card-name">{entry.name}</div>
        {entry.url && (
          <a
            className="card-external"
            href={entry.url}
            target="_blank"
            rel={externalRel}
            aria-label={`Visit ${entry.name} website`}
          >
            ↗
          </a>
        )}
      </div>
      <p className="card-oneliner">{entry.one_liner || ''}</p>
      <div className="card-footer">
        {visibleCats.map((c) => (
          <Link
            key={c}
            href={`/category/${categorySlug(c)}`}
            prefetch={false}
            className="category-tag"
          >
            {categoryLabel(c)}
          </Link>
        ))}
        {hiddenCats.length > 0 && (
          <span
            className="category-tag category-tag-more"
            title={hiddenCats.map(categoryLabel).join(', ')}
          >
            +{hiddenCats.length}
          </span>
        )}
        {entry.type === 'ryoka' && <span className="label-made">Made by us</span>}
        {entry.type === 'affiliate' && <span className="label-affiliate">Affiliate</span>}
      </div>
    </div>
  )
}
