import { useSyncExternalStore } from 'react'

import { SIDEBAR_KEY } from './sidebarKey'
const EVENT = 'stackdesk-sidebar-change'

/**
 * Collapsed state lives on <html data-sidebar="collapsed">. An inline script in
 * layout.tsx sets it before first paint from localStorage, so CSS can lay out
 * the rail with no flicker. React reads/writes the same attribute.
 */
function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb)
  return () => window.removeEventListener(EVENT, cb)
}
const getSnapshot = () => document.documentElement.dataset.sidebar === 'collapsed'

export function useSidebarCollapsed(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, () => false)
}

export function setSidebarCollapsed(collapsed: boolean) {
  const root = document.documentElement
  root.classList.add('sidebar-anim')
  if (collapsed) root.dataset.sidebar = 'collapsed'
  else delete root.dataset.sidebar
  try {
    localStorage.setItem(SIDEBAR_KEY, collapsed ? 'collapsed' : 'expanded')
  } catch {}
  window.dispatchEvent(new Event(EVENT))
}
