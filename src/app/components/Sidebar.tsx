import Link from 'next/link'
import SidebarShell from './SidebarShell'
import NavLink from './NavLink'
import Logo from './Logo'
import type { CategoryItem } from '../lib/categoryList'

export default function Sidebar({
  categories,
  name,
}: {
  categories: CategoryItem[]
  name: string
}) {
  return (
    <SidebarShell name={name}>
      <Link href="/" className="wordmark"><Logo />{name}</Link>

      <nav className="sidebar-menu" aria-label="Main">
        <NavLink href="/">
          <span className="menu-num">[1]</span> Browse
        </NavLink>
        <NavLink href="/submit">
          <span className="menu-num">[2]</span> Submit
        </NavLink>
        <NavLink href="/advertise">
          <span className="menu-num">[3]</span> Advertise
        </NavLink>
        <NavLink href="/get-reviewed">
          <span className="menu-num">[4]</span> Get reviewed
        </NavLink>
      </nav>

      <div className="sidebar-label">
        <Link href="/categories" prefetch={false}>Categories</Link>
      </div>
      <nav className="sidebar-cats" aria-label="Categories">
        {categories.map((c) => (
          <NavLink key={c.slug} href={`/category/${c.slug}`} prefetch={false}>
            <span className="cat-marker" aria-hidden="true" />
            <span className="cat-name">{c.label}</span>
            <span className="cat-count">{c.count}</span>
          </NavLink>
        ))}
      </nav>
    </SidebarShell>
  )
}
