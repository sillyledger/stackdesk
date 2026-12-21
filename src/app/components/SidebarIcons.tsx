const base = {
  width: 18,
  height: 18,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'square' as const,
  strokeLinejoin: 'miter' as const,
  'aria-hidden': true,
  focusable: false,
}

export const BrowseIcon = () => (
  <svg {...base}><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /></svg>
)
export const CategoriesIcon = () => (
  <svg {...base}><path d="M3 6h18M3 12h18M3 18h18" /></svg>
)
export const SubmitIcon = () => (
  <svg {...base}><path d="M12 5v14M5 12h14" /></svg>
)
export const AdvertiseIcon = () => (
  <svg {...base}><path d="M3 10v4h4l7 5V5L7 10H3z" /><path d="M18 9a4 4 0 0 1 0 6" /></svg>
)
export const ReviewIcon = () => (
  <svg {...base}><path d="M12 3l2.7 5.6 6.3.9-4.5 4.4 1 6.1L12 17l-5.5 3 1-6.1L3 9.5l6.3-.9L12 3z" /></svg>
)
export const ChevronIcon = () => (
  <svg {...base} width={14} height={14}><path d="M6 9l6 6 6-6" /></svg>
)
export const SidebarToggleIcon = () => (
  <svg {...base}><rect x="3" y="4" width="18" height="16" /><path d="M9 4v16" /></svg>
)
export const MenuIcon = () => (
  <svg {...base}><path d="M3 6h18M3 12h18M3 18h18" /></svg>
)
export const CloseIcon = () => (
  <svg {...base}><path d="M5 5l14 14M19 5L5 19" /></svg>
)
