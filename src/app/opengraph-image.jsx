import { ImageResponse } from 'next/og'

export const alt =
  'Christian Nicolussi — Enterprise AI leader, engineer and keynote speaker'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          color: '#f5f5f4',
          background:
            'radial-gradient(circle at 82% 18%, rgba(120,113,108,.28), transparent 34%), linear-gradient(135deg, #09090b 0%, #18181b 58%, #292524 100%)',
        }}
      >
        <div
          style={{
            display: 'flex',
            fontSize: 24,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: '#a8a29e',
          }}
        >
          Enterprise AI · Engineering · Keynotes
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              maxWidth: 980,
              fontSize: 88,
              fontWeight: 600,
              lineHeight: 0.96,
              letterSpacing: '-0.045em',
            }}
          >
            Christian Nicolussi
          </div>
          <div
            style={{
              display: 'flex',
              marginTop: 28,
              fontSize: 29,
              lineHeight: 1.4,
              color: '#d6d3d1',
            }}
          >
            AI Engineering Leader · Voice, Agents & Enterprise AI
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 22,
            color: '#a8a29e',
          }}
        >
          christian-nicolussi.com
        </div>
      </div>
    ),
    size,
  )
}
