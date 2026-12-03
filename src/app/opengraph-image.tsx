import { ImageResponse } from 'next/og';

export const alt = 'Piala Dunia 2026 - Hasil, Klasemen & Bracket Terlengkap';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: 'linear-gradient(135deg, #0a0e17 0%, #1e2740 100%)',
          color: '#f1f5f9',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ fontSize: 40, letterSpacing: 6, color: '#f43545' }}>FIFA WORLD CUP</div>
        <div style={{ fontSize: 120, fontWeight: 700, lineHeight: 1.1, marginTop: 24 }}>PIALA DUNIA 2026</div>
        <div style={{ fontSize: 40, marginTop: 24, color: '#94a3b8' }}>
          Hasil, klasemen, bracket & statistik 48 tim
        </div>
        <div style={{ display: 'flex', marginTop: 48, height: 8, width: 360 }}>
          <div style={{ flex: 1, background: '#f43545' }} />
          <div style={{ flex: 1, background: '#f5c518' }} />
          <div style={{ flex: 1, background: '#16a34a' }} />
        </div>
      </div>
    ),
    size
  );
}
