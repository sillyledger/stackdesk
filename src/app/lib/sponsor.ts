// The one sponsor slot. Set to an object to go live, or null to show the
// "Sponsor this spot" card. This is config, not a data store.
export interface Sponsor {
  name: string
  /** Max 120 characters. */
  description: string
  url: string
  logo?: string
}

export const sponsor: Sponsor | null = null
