export const SITE_NAME = 'Stackdesk'
// Live domain. Switch via NEXT_PUBLIC_SITE_URL once stackdesk.work is connected.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://harova.xyz'
).replace(/\/+$/, '')
export const SITE_TAGLINE = 'Find the right tools for your stack'
export const SITE_DESCRIPTION =
  'A curated directory of software, services, and platforms — reviewed and organized.'

// Existing Ryoka mailbox. Swap here once a stackdesk address exists.
export const CONTACT_EMAIL = 'harova@ryoka.xyz'
