'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

/** Client leaf: a link that only needs to know whether it is the active one. */
export default function NavLink({
  href,
  prefetch,
  children,
}: {
  href: string
  prefetch?: boolean
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const active = pathname === href
  return (
    <Link
      href={href}
      prefetch={prefetch}
      className={active ? 'active' : undefined}
      aria-current={active ? 'page' : undefined}
    >
      {children}
    </Link>
  )
}
