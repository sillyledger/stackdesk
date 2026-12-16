'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import ToolCard from './ToolCard'
import type { DirectoryEntry } from '../lib/directory'

export default function DirectoryBrowser({
  entries,
}: {
  entries: DirectoryEntry[]
}) {
  const [query, setQuery] = useState('')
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
