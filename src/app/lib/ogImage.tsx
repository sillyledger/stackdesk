import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import path from 'node:path'

export const ogSize = { width: 1200, height: 630 }

// Same Cascade mark as components/Logo.tsx and icon.svg (tile gaps use the
// image background, #141518, as icon.svg does).
function Mark({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="8 8 46 48">
      <g stroke="#141518" strokeWidth="3">
        <rect x="8" y="30" width="26" height="26" rx="5" fill="#3e4974" />
        <rect x="18" y="19" width="26" height="26" rx="5" fill="#5e70ba" />
        <rect x="28" y="8" width="26" height="26" rx="5" fill="#7d97ff" />
      </g>
    </svg>
  )
}

export async function renderOgImage() {
  const fira = await readFile(path.join(process.cwd(), 'src/app/fonts/FiraSans-Bold.ttf'))

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#141518',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'Fira Sans',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <Mark size={150} />
          <div style={{ fontSize: 128, fontWeight: 700, color: '#ffffff', marginLeft: 32 }}>
            stackdesk
          </div>
        </div>
        <div style={{ fontSize: 40, color: '#9b9ea6', marginTop: 48 }}>
          A hand-picked directory of software tools
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [{ name: 'Fira Sans', data: fira, weight: 700, style: 'normal' }],
    }
  )
}
