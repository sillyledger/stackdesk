import { ImageResponse } from 'next/og'

export const ogSize = { width: 1200, height: 630 }

export function renderOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#141518',
          color: '#ffffff',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 96,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <svg width="160" height="160" viewBox="0 0 32 32">
            <path d="M7 7H25V11H11V14H25V25H7V21H21V18H7Z" fill="#7d97ff" />
          </svg>
          <div style={{ fontSize: 120, fontWeight: 700, marginLeft: 32 }}>stackdesk</div>
        </div>
        <div style={{ fontSize: 44, marginTop: 40, color: '#ffffff' }}>
          A hand-picked directory of software tools
        </div>
      </div>
    ),
    ogSize
  )
}
