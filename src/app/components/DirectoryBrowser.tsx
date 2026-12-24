'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import ToolCard from './ToolCard'
import FeaturedCard from './FeaturedCard'
import type { DirectoryEntry } from '../lib/directory'

const PAGE_SIZE = 24
// The featured card takes one grid slot, so the first page shows one tool fewer.
const FIRST_PAGE = PAGE_SIZE - 1

export default function DirectoryBrowser({
  entries,
}: {
  entries: DirectoryEntry[]
}) {
  const [query, setQuery] = useState('')
  const [visibleCount, setVisibleCount] = useState(FIRST_PAGE)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return
      const t = e.target as HTMLElement | null
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return
      e.preventDefault()
      inputRef.current?.focus()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return entries.filter((e) => {
      if (!q) return true
      return (
        e.name.toLowerCase().includes(q) ||
        (e.one_liner || '').toLowerCase().includes(q)
      )
    })
  }, [entries, query])

  // The featured card is hidden while searching, so give its slot back to a tool.
  const searching = query.trim() !== ''
  const limit = searching ? visibleCount + 1 : visibleCount
  const shown = Math.min(limit, filtered.length)

  return (
    <>
      <div className="search-box">
        <span className="search-prompt" aria-hidden="true">&gt;</span>
        <input
          ref={inputRef}
          type="text"
          placeholder="Search tools, platforms, services"
          aria-label="Search tools"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setVisibleCount(FIRST_PAGE)
          }}
        />
        <kbd className="search-key">/</kbd>
      </div>

      <p className="count">
        {shown < filtered.length
          ? `Showing ${shown} of ${filtered.length} tools`
          : `Showing ${filtered.length} ${filtered.length === 1 ? 'tool' : 'tools'}`}
      </p>

      {filtered.length > 0 ? (
        <>
          <div className="grid">
            {!searching && <FeaturedCard />}
            {filtered.slice(0, limit).map((e) => (
              <ToolCard key={e.id} entry={e} />
            ))}
          </div>
          {shown < filtered.length && (
            <div className="load-more-wrap">
              <button
                type="button"
                className="load-more"
                onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}
              >
                Load more
              </button>
            </div>
          )}
        </>
      ) : (
        <p className="empty">No tools match that search.</p>
      )}
    </>
  )
}
