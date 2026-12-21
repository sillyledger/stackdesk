'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSidebarCollapsed } from '../lib/sidebarState'

/**
 * Sidebar link: icon + label. Active when the path equals `href` or sits under
 * one of `matchPrefixes`. In the collapsed rail the label is hidden by CSS and
 * exposed as a tooltip + accessible name instead.
 */
export default function NavLink({
  href,
  label,
  icon,
  matchPrefixes,
  prefetch,
  className,
  children,
}: {
  href: string
  label?: string
  icon?: React.ReactNode
  matchPrefixes?: string[]
  prefetch?: boolean
  className?: string
  children?: React.ReactNode
}) {
  const pathname = usePathname()
  const collapsed = useSidebarCollapsed()
  const active =
    pathname === href || !!matchPrefixes?.some((p) => pathname.startsWith(p))
  const cls = [className, active ? 'active' : ''].filter(Boolean).join(' ') || undefined
  return (
    <Link
      href={href}
      prefetch={prefetch}
      className={cls}
      aria-current={active ? 'page' : undefined}
      aria-label={collapsed && label ? label : undefined}
      title={collapsed && label ? label : undefined}
    >
      {icon && <span className="nav-icon">{icon}</span>}
      {label ? <span className="nav-label">{label}</span> : children}
    </Link>
  )
}
