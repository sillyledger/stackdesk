'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Logo from './Logo'

/**
 * Client leaf: owns only the mobile drawer open/close state. The sidebar
 * contents arrive as server-rendered children.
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

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <>
      <header className="topbar">
        <Link href="/" className="wordmark"><Logo />{name}</Link>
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
        {children}
      </aside>
    </>
  )
}
