/**
 * Generates a 120-frame cinematic tower fly-in sequence for the hero canvas scrub.
 * Replace these procedural frames with real drone/orbit captures for production.
 *
 * Usage: node scripts/generate-sequence.mjs
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, '../public/seq');
const TOTAL = 120;
const WIDTH = 1280;
const HEIGHT = 720;

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function easeInOut(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function buildSvg(progress) {
  const t = easeInOut(progress);
  const camZ = lerp(1.55, 0.92, t);
  const camY = lerp(80, -30, t);
  const camX = lerp(-120, 40, t);
  const yaw = lerp(-18, 12, t);
  const fog = lerp(0.55, 0.18, t);
  const glow = lerp(0.15, 0.45, t);

  const floors = Array.from({ length: 28 }, (_, i) => {
    const y = 560 - i * 16;
    const lit = (i + Math.floor(progress * 40)) % 3 === 0;
    return `<rect x="560" y="${y}" width="160" height="8" fill="${lit ? '#d9bd82' : '#5f6764'}" opacity="${lit ? 0.85 : 0.35}"/>
      <rect x="560" y="${y}" width="8" height="8" fill="#8f9a96" opacity="0.45"/>
      <rect x="712" y="${y}" width="8" height="8" fill="#8f9a96" opacity="0.45"/>`;
  }).join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#121614"/>
      <stop offset="55%" stop-color="#1c211e"/>
      <stop offset="100%" stop-color="#2a2f2a"/>
    </linearGradient>
    <linearGradient id="tower" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#8d867b"/>
      <stop offset="50%" stop-color="#5f5a53"/>
      <stop offset="100%" stop-color="#3a3833"/>
    </linearGradient>
    <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#2d322e"/>
      <stop offset="100%" stop-color="#171a18"/>
    </linearGradient>
    <radialGradient id="halo" cx="50%" cy="42%" r="45%">
      <stop offset="0%" stop-color="#b49a66" stop-opacity="${glow}"/>
      <stop offset="100%" stop-color="#b49a66" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <rect width="100%" height="100%" fill="url(#sky)"/>
  <circle cx="980" cy="120" r="3" fill="#f2eee5" opacity="0.55"/>
  <circle cx="240" cy="90" r="2" fill="#f2eee5" opacity="0.35"/>
  <circle cx="420" cy="160" r="1.5" fill="#f2eee5" opacity="0.4"/>
  <rect x="0" y="520" width="100%" height="200" fill="url(#ground)"/>

  <ellipse cx="640" cy="300" rx="360" ry="260" fill="url(#halo)"/>

  <g transform="translate(${camX} ${camY}) scale(${camZ}) rotate(${yaw} 640 360)">
    <polygon points="420,620 860,620 780,540 500,540" fill="#2a2e2a" opacity="0.9"/>
    <rect x="530" y="120" width="220" height="460" fill="url(#tower)"/>
    <rect x="545" y="100" width="190" height="28" fill="#a99b88"/>
    <rect x="560" y="70" width="160" height="36" fill="#777168"/>
    <polygon points="560,70 720,70 700,42 580,42" fill="#b49a66" opacity="0.75"/>
    ${floors}
    <rect x="530" y="120" width="18" height="460" fill="#f2eee5" opacity="0.08"/>
    <rect x="732" y="120" width="18" height="460" fill="#000" opacity="0.18"/>
    <rect x="360" y="420" width="90" height="200" fill="#4a4f4a" opacity="0.75"/>
    <rect x="830" y="380" width="110" height="240" fill="#3f4440" opacity="0.7"/>
    <rect x="280" y="480" width="70" height="140" fill="#55524c" opacity="0.55"/>
    <rect x="930" y="460" width="80" height="160" fill="#55524c" opacity="0.5"/>
  </g>

  <rect width="100%" height="100%" fill="#0d100f" opacity="${fog}"/>
  <rect width="100%" height="100%" fill="none" stroke="#b49a66" stroke-opacity="0.08" stroke-width="2"/>
</svg>`;
}

await fs.mkdir(outDir, { recursive: true });

console.log(`Generating ${TOTAL} frames → ${outDir}`);

for (let i = 0; i < TOTAL; i += 1) {
  const progress = i / (TOTAL - 1);
  const frame = String(i + 1).padStart(4, '0');
  const file = path.join(outDir, `tower_${frame}.webp`);
  const svg = Buffer.from(buildSvg(progress));

  await sharp(svg).webp({ quality: 78 }).toFile(file);

  if ((i + 1) % 20 === 0 || i === TOTAL - 1) {
    console.log(`  ${i + 1}/${TOTAL}`);
  }
}

console.log('Done.');
