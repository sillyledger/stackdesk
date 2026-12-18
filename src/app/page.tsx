import type { Metadata } from 'next'
import DirectoryBrowser from './components/DirectoryBrowser'
import RailLayout from './components/RailLayout'
import { getEntries } from './lib/directory'
import { SITE_TAGLINE } from './lib/site'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

export default async function Home() {
  const entries = await getEntries()
  // The parent company's own products first, otherwise API order.
  const ordered = [
    ...entries.filter((e) => e.type === 'ryoka'),
    ...entries.filter((e) => e.type !== 'ryoka'),
  ]

  return (
    <RailLayout>
      <div className="hero">
        <h1>{SITE_TAGLINE}</h1>
        <p>
          A curated directory of software, services, and platforms, reviewed
          and organized.
        </p>
      </div>
      <DirectoryBrowser entries={ordered} />
    </RailLayout>
  )
}
