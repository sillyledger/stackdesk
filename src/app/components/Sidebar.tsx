'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { CategoryItem } from '../lib/categoryList'

export default function Sidebar({
  categories,
  name,
}: {
  categories: CategoryItem[]
  name: string
}) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  const activeSlug = pathname.startsWith('/category/')
    ? decodeURIComponent(pathname.split('/')[2] || '')
    : null

  return (
    <>
      <header className="topbar">
        <Link href="/" className="wordmark">{name}</Link>
        <button
          type="button"
          className="topbar-toggle"
          aria-expanded={open}
          aria-controls="sidebar"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </header>

      {open && <div className="sidebar-scrim" onClick={() => setOpen(false)} />}

      <aside id="sidebar" className={`sidebar${open ? ' sidebar-open' : ''}`}>
        <Link href="/" className="wordmark">{name}</Link>

        <nav className="sidebar-menu" aria-label="Main">
          <Link href="/" className={pathname === '/' ? 'active' : ''}>
            <span className="menu-num">[1]</span> Browse
          </Link>
          <Link href="/submit" className={pathname === '/submit' ? 'active' : ''}>
            <span className="menu-num">[2]</span> Submit
          </Link>
        </nav>

        <div className="sidebar-label">
          <Link href="/categories">Categories</Link>
        </div>
        <nav className="sidebar-cats" aria-label="Categories">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              className={activeSlug === c.slug ? 'active' : ''}
            >
              <span className="cat-marker">{activeSlug === c.slug ? '>' : ''}</span>
              <span className="cat-name">{c.label}</span>
              <span className="cat-count">{c.count}</span>
            </Link>
          ))}
        </nav>
      </aside>
    </>
  )
}
