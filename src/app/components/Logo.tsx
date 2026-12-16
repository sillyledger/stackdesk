// The Stackdesk mark (three cascading tiles), inline so it costs no request.
// Tile gaps use the sidebar colour (#1c1d21 = --bg).
export default function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="8 8 46 48"
      aria-hidden="true"
      focusable="false"
      className="logo-mark"
    >
      <g stroke="#1c1d21" strokeWidth="3">
        <rect x="8" y="30" width="26" height="26" rx="5" fill="#3e4974" />
        <rect x="18" y="19" width="26" height="26" rx="5" fill="#5e70ba" />
        <rect x="28" y="8" width="26" height="26" rx="5" fill="#7d97ff" />
      </g>
    </svg>
  )
}
