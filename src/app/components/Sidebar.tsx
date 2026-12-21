import SidebarShell from './SidebarShell'
import NavLink from './NavLink'
import CategoriesMenu from './CategoriesMenu'
import {
  BrowseIcon,
  SubmitIcon,
  AdvertiseIcon,
  ReviewIcon,
} from './SidebarIcons'
import type { CategoryItem } from '../lib/categoryList'

const TOP_CATEGORIES = 8

export default function Sidebar({
  categories,
  name,
}: {
  categories: CategoryItem[]
  name: string
}) {
  const top = [...categories]
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label))
    .slice(0, TOP_CATEGORIES)

  return (
    <SidebarShell name={name}>
      <nav className="sidebar-menu" aria-label="Main">
        <NavLink href="/" label="Browse" icon={<BrowseIcon />} />
        <CategoriesMenu top={top} />
        <NavLink href="/submit" label="Submit" icon={<SubmitIcon />} />
        <NavLink href="/advertise" label="Advertise" icon={<AdvertiseIcon />} />
        <NavLink href="/get-reviewed" label="Get Reviewed" icon={<ReviewIcon />} />
      </nav>
    </SidebarShell>
  )
}
