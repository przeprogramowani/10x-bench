/**
 * Generuje public/og.png (1200x630) z prostego SVG przy użyciu sharp.
 * Uruchom: node scripts/generate-og.mjs
 */
import sharp from 'sharp';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1200" y2="630" gradientUnits="userSpaceOnUse">
      <stop stop-color="#0c0c16"/>
      <stop offset="1" stop-color="#07070e"/>
    </linearGradient>
    <linearGradient id="brand" x1="0" y1="0" x2="1" y2="0">
      <stop stop-color="#FF9142"/>
      <stop offset="1" stop-color="#F06400"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.85" cy="0.1" r="0.9">
      <stop stop-color="#8b5cf6" stop-opacity="0.35"/>
      <stop offset="1" stop-color="#8b5cf6" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <g transform="translate(80,80)">
    <rect width="96" height="96" rx="24" fill="url(#brand)"/>
    <path d="M36 32L20 48L36 64" stroke="#fff" stroke-width="6.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <path d="M60 32L76 48L60 64" stroke="#fff" stroke-width="6.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <path d="M53 26L43 70" stroke="#fff" stroke-width="6.4" stroke-linecap="round" opacity="0.85"/>
  </g>
  <text x="200" y="145" font-family="Helvetica, Arial, sans-serif" font-size="52" font-weight="bold" fill="#ffffff">Przeprogramowani</text>
  <text x="80" y="300" font-family="Helvetica, Arial, sans-serif" font-size="76" font-weight="bold" fill="#ffffff">Szersze spojrzenie</text>
  <text x="80" y="390" font-family="Helvetica, Arial, sans-serif" font-size="76" font-weight="bold" fill="#FF9142">na programowanie</text>
  <text x="80" y="480" font-family="Helvetica, Arial, sans-serif" font-size="34" fill="#94a3b8">10xDevs  •  Opanuj Frontend  •  Opanuj TypeScript</text>
  <text x="80" y="540" font-family="Helvetica, Arial, sans-serif" font-size="30" fill="#64748b">Podcasty  •  YouTube  •  Newsletter  •  przeprogramowani.pl</text>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile(join(root, 'public', 'og.png'));
console.log('✔ public/og.png wygenerowany');