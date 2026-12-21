'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Logo from './Logo'
import { MenuIcon, CloseIcon, SidebarToggleIcon } from './SidebarIcons'
import { setSidebarCollapsed, useSidebarCollapsed } from '../lib/sidebarState'

/**
 * Client leaf: owns the mobile drawer state and the desktop collapse toggle.
 * The menu contents arrive as server-rendered children.
 */
export default function SidebarShell({
  name,
  children,
}: {
  name: string
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const collapsed = useSidebarCollapsed()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <header className="topbar">
        <Link href="/" className="wordmark"><Logo />{name}</Link>
        <button
          type="button"
          className="topbar-toggle"
          aria-expanded={open}
          aria-controls="sidebar"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </header>

      {open && <div className="sidebar-scrim" onClick={() => setOpen(false)} />}

      <aside id="sidebar" className={`sidebar${open ? ' sidebar-open' : ''}`}>
        <div className="sidebar-head">
          <Link href="/" className="wordmark"><Logo />{name}</Link>
          <button
            type="button"
            className="sidebar-collapse"
            aria-expanded={!collapsed}
            aria-controls="sidebar-scroll"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            onClick={() => setSidebarCollapsed(!collapsed)}
          >
            <SidebarToggleIcon />
          </button>
        </div>
        <div id="sidebar-scroll" className="sidebar-scroll">{children}</div>
      </aside>
    </>
  )
}
