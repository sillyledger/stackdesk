'use client'

import { useState } from 'react'
import { usePathname } from 'next/navigation'
import NavLink from './NavLink'
import { CategoriesIcon, ChevronIcon } from './SidebarIcons'
import type { CategoryItem } from '../lib/categoryList'

/**
 * Expandable "Categories" menu item. Expanded sidebar: a disclosure button that
 * reveals the top categories + "View all". Collapsed rail: the same slot is a
 * plain link straight to /categories (swapped by CSS, no JS needed).
 */
export default function CategoriesMenu({ top }: { top: CategoryItem[] }) {
  const pathname = usePathname()
  const inCategories = pathname === '/categories' || pathname.startsWith('/category/')
  const [open, setOpen] = useState(inCategories)

  return (
    <div className="menu-group">
      <button
        type="button"
        className={`menu-item cat-toggle${inCategories ? ' active' : ''}`}
        aria-expanded={open}
        aria-controls="sidebar-cat-list"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="nav-icon"><CategoriesIcon /></span>
        <span className="nav-label">Categories</span>
        <span className={`cat-chevron${open ? ' open' : ''}`}><ChevronIcon /></span>
      </button>

      <div className="cat-rail-link">
        <NavLink
          href="/categories"
          label="Categories"
          icon={<CategoriesIcon />}
          matchPrefixes={['/category/']}
        />
      </div>

      {open && (
        <div id="sidebar-cat-list" className="sidebar-cats">
          {top.map((c) => (
            <NavLink key={c.slug} href={`/category/${c.slug}`} prefetch={false}>
              <span className="cat-marker" aria-hidden="true" />
              <span className="cat-name">{c.label}</span>
              <span className="cat-count">{c.count}</span>
            </NavLink>
          ))}
          <NavLink href="/categories" className="cat-all">
            <span className="cat-marker" aria-hidden="true" />
            <span className="cat-name">View all categories</span>
          </NavLink>
        </div>
      )}
    </div>
  )
}
