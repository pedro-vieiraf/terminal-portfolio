import { ImageResponse } from 'next/og';

export const alt = 'Pedro Vieira, junior Java backend developer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 90, background: '#000', color: '#ededed' }}>
        <div style={{ fontSize: 40, color: '#fd8515' }}>{'>_ pedro'}</div>
        <div style={{ fontSize: 96, color: '#ef5350', marginTop: 20 }}>Pedro Vieira</div>
        <div style={{ fontSize: 50, marginTop: 10 }}>Junior Java backend developer</div>
        <div style={{ fontSize: 34, color: '#a1a1aa', marginTop: 30 }}>Java · Spring Boot · PostgreSQL</div>
      </div>
    ),
    size,
  );
}
