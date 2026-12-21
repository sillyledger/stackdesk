'use client'

import { useState } from 'react'
import Link from 'next/link'
import type { CategoryItem } from '../lib/categoryList'

/** Alphabetical category grid with a client-side filter input. */
export default function CategoryGrid({ categories }: { categories: CategoryItem[] }) {
  const [q, setQ] = useState('')
  const needle = q.trim().toLowerCase()
  const shown = needle
    ? categories.filter((c) => c.label.toLowerCase().includes(needle))
    : categories

  return (
    <>
      <p className="count" style={{ marginTop: 12 }}>
        {needle ? `${shown.length} of ${categories.length}` : categories.length}{' '}
        {categories.length === 1 ? 'category' : 'categories'}
      </p>

      <label className="search-box category-filter">
        <span className="search-prompt" aria-hidden="true">&gt;</span>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Filter categories"
          aria-label="Filter categories"
        />
      </label>

      {shown.length === 0 ? (
        <p className="empty">No categories match “{q.trim()}”.</p>
      ) : (
        <div className="category-grid">
          {shown.map((c) => (
            <Link key={c.slug} href={`/category/${c.slug}`} className="category-card">
              <span className="card-name">{c.label}</span>
              <span className="category-card-count">
                {c.count} {c.count === 1 ? 'tool' : 'tools'}
              </span>
            </Link>
          ))}
        </div>
      )}
    </>
  )
}
