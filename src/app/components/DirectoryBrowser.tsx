'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import ToolCard from './ToolCard'
import type { DirectoryEntry } from '../lib/directory'
import { entryFlags } from '../lib/categoryList'

type Filter = 'all' | 'free' | 'oss'

export default function DirectoryBrowser({
  entries,
}: {
  entries: DirectoryEntry[]
}) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Filter>('all')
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

  // The API has no pricing/licence data yet, so those segments stay disabled
  // until at least one entry carries the flag.
  const hasFree = useMemo(() => entries.some((e) => entryFlags(e).free_tier), [entries])
  const hasOss = useMemo(() => entries.some((e) => entryFlags(e).open_source), [entries])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return entries.filter((e) => {
      if (filter === 'free' && !entryFlags(e).free_tier) return false
      if (filter === 'oss' && !entryFlags(e).open_source) return false
      if (!q) return true
      return (
        e.name.toLowerCase().includes(q) ||
        (e.one_liner || '').toLowerCase().includes(q)
      )
    })
  }, [entries, query, filter])

  const segments: { id: Filter; label: string; enabled: boolean }[] = [
    { id: 'all', label: 'All', enabled: true },
    { id: 'free', label: 'Free tier', enabled: hasFree },
    { id: 'oss', label: 'Open source', enabled: hasOss },
  ]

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
          onChange={(e) => setQuery(e.target.value)}
        />
        <kbd className="search-key">/</kbd>
      </div>

      <div className="segmented" role="group" aria-label="Filter">
        {segments.map((s) => (
          <button
            key={s.id}
            type="button"
            className={filter === s.id ? 'active' : ''}
            disabled={!s.enabled}
            title={s.enabled ? undefined : 'No pricing data available yet'}
            onClick={() => setFilter(s.id)}
          >
            {s.label}
          </button>
        ))}
      </div>

      <p className="count">Showing {filtered.length} {filtered.length === 1 ? 'tool' : 'tools'}</p>

      {filtered.length > 0 ? (
        <div className="grid">
          {filtered.map((e) => (
            <ToolCard key={e.id} entry={e} />
          ))}
        </div>
      ) : (
        <p className="empty">No tools match that search.</p>
      )}
    </>
  )
}
