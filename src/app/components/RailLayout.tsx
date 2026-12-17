import SponsorCard from './SponsorCard'

/** Content column + sticky right rail (sponsor card by default). */
export default function RailLayout({
  children,
  rail,
}: {
  children: React.ReactNode
  rail?: React.ReactNode
}) {
  return (
    <div className="with-rail">
      <div>{children}</div>
      <aside className="rail">{rail ?? <SponsorCard />}</aside>
    </div>
  )
}
