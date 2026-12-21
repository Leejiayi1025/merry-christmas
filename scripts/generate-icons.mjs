import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = path.join(root, 'public');
await mkdir(publicDir, { recursive: true });

function starPoints(cx, cy, outer, inner, points = 5, rotation = -Math.PI / 2) {
  const pts = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = rotation + (i * Math.PI) / points;
    pts.push(`${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`);
  }
  return pts.join(' ');
}

function sparkle(cx, cy, r, fill = '#f3d79b', opacity = 1) {
  const d = `M ${cx} ${cy - r} Q ${cx + r * 0.16} ${cy - r * 0.16} ${cx + r} ${cy} Q ${cx + r * 0.16} ${cy + r * 0.16} ${cx} ${cy + r} Q ${cx - r * 0.16} ${cy + r * 0.16} ${cx - r} ${cy} Q ${cx - r * 0.16} ${cy - r * 0.16} ${cx} ${cy - r} Z`;
  return `<path d="${d}" fill="${fill}" opacity="${opacity}"/>`;
}

function iconSvg(scale = 1, withOuterBg = true) {
  const bigStar = starPoints(0, 6, 124, 55);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <defs>
    <radialGradient id="bg" cx="50%" cy="28%" r="90%">
      <stop offset="0%" stop-color="#235847"/>
      <stop offset="55%" stop-color="#11362d"/>
      <stop offset="100%" stop-color="#081e19"/>
    </radialGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="0.8" y2="1">
      <stop offset="0%" stop-color="#f7e2b3"/>
      <stop offset="45%" stop-color="#e0b56b"/>
      <stop offset="100%" stop-color="#b27c38"/>
    </linearGradient>
    <linearGradient id="ribbon" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#d95a49"/>
      <stop offset="100%" stop-color="#a4352b"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#f5d899" stop-opacity=".42"/>
      <stop offset="100%" stop-color="#f5d899" stop-opacity="0"/>
    </radialGradient>
  </defs>
  ${withOuterBg ? '<rect width="512" height="512" fill="url(#bg)"/>' : ''}
  <circle cx="256" cy="238" r="188" fill="url(#glow)"/>
  <g transform="translate(256 256) scale(${scale}) translate(-256 -256)">
    <rect x="32" y="32" width="448" height="448" rx="104" fill="none" stroke="#e6c07b" stroke-opacity=".42" stroke-width="2.5"/>
    <path d="M256 74 V150" stroke="#e6c07b" stroke-width="5" stroke-linecap="round" opacity=".8"/>
    <circle cx="256" cy="78" r="8" fill="#e6c07b"/>
    <g transform="translate(0 28)">
      <path d="M256 88 L274 160 L342 132 L300 196 L374 226 L298 250 L322 322 L256 284 L190 322 L214 250 L138 226 L212 196 L170 132 L238 160 Z" fill="url(#gold)" stroke="#8c612c" stroke-opacity=".35" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="${bigStar}" transform="translate(0 0)" fill="url(#gold)" opacity="0"/>
    </g>
    <polygon points="${starPoints(256, 260, 128, 56)}" fill="url(#gold)" stroke="#8a5e2a" stroke-opacity=".45" stroke-width="3" stroke-linejoin="round"/>
    <polygon points="${starPoints(256, 260, 72, 31)}" fill="none" stroke="#fff4da" stroke-opacity=".42" stroke-width="2.5" stroke-linejoin="round"/>
    <g transform="translate(256 356)">
      <path d="M0 16 C-44 -22 -92 -12 -98 16 C-74 50 -28 44 0 16 Z" fill="#c4493b"/>
      <path d="M0 16 C44 -22 92 -12 98 16 C74 50 28 44 0 16 Z" fill="#a9372d"/>
      <path d="M0 16 C-20 44 -52 68 -74 70 C-76 44 -46 22 0 16 Z" fill="#d95a49"/>
      <path d="M0 16 C20 44 52 68 74 70 C76 44 46 22 0 16 Z" fill="#b93f33"/>
      <circle cx="0" cy="16" r="19" fill="#e7a957" stroke="#8a5e2a" stroke-width="3"/>
    </g>
    ${sparkle(112, 118, 19)}${sparkle(404, 150, 13, '#f7e2b3', 0.85)}${sparkle(396, 382, 17, '#f7e2b3', 0.7)}${sparkle(118, 354, 10, '#f3d79b', 0.6)}
    <circle cx="134" cy="246" r="4.5" fill="#f7e2b3" opacity=".65"/>
    <circle cx="386" cy="258" r="5.5" fill="#f7e2b3" opacity=".6"/>
  </g>
</svg>`;
}

const favicon = iconSvg(1);
await writeFile(path.join(publicDir, 'favicon.svg'), favicon, 'utf8');
await sharp(Buffer.from(favicon)).resize(192, 192).png().toFile(path.join(publicDir, 'pwa-192x192.png'));
await sharp(Buffer.from(favicon)).resize(512, 512).png().toFile(path.join(publicDir, 'pwa-512x512.png'));
await sharp(Buffer.from(iconSvg(0.8))).resize(512, 512).png().toFile(path.join(publicDir, 'maskable-512x512.png'));
await sharp(Buffer.from(favicon)).resize(180, 180).png().toFile(path.join(publicDir, 'apple-touch-icon.png'));
console.log('icons generated');
