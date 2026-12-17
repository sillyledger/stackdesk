export const SITE_NAME = 'Stackdesk'
// Single source for absolute URLs. Override with NEXT_PUBLIC_SITE_URL.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://stackdesk.work'
).replace(/\/+$/, '')
export const PARENT_NAME = 'Point7'
export const PARENT_URL = 'https://point7.be'
export const SITE_TAGLINE = 'Find the right tools for your stack'
export const SITE_DESCRIPTION =
  'A curated directory of software, services, and platforms, reviewed and organized.'

// Existing Ryoka mailbox. Swap here once a stackdesk address exists.
export const CONTACT_EMAIL = 'harova@ryoka.xyz'
