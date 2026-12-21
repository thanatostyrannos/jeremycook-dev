// Renders the social sharing card (public/og.png) from an SVG so it needs no design tool.
import sharp from 'sharp';
import { site } from '../src/data/site.js';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0a1222"/><stop offset="1" stop-color="#112447"/></linearGradient>
    <linearGradient id="ac" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2dd4bf"/><stop offset="1" stop-color="#fbbf24"/></linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <g opacity="0.18" stroke="#2dd4bf">${Array.from({ length: 14 }, (_, i) => `<line x1="${700 + i * 40}" y1="0" x2="${500 + i * 60}" y2="630"/>`).join('')}</g>
  <rect x="80" y="96" width="120" height="10" rx="5" fill="url(#ac)"/>
  <text x="80" y="230" font-family="DejaVu Sans, Arial, sans-serif" font-size="92" font-weight="700" fill="#dbe4f5">${esc(site.name)}</text>
  <text x="80" y="300" font-family="DejaVu Sans, Arial, sans-serif" font-size="34" fill="#2dd4bf">${esc(site.role)}</text>
  <text x="80" y="370" font-family="DejaVu Sans, Arial, sans-serif" font-size="30" fill="#8d9bbb">${esc(site.tagline)}</text>
  <text x="80" y="540" font-family="DejaVu Sans Mono, monospace" font-size="28" fill="#fbbf24">jeremycook.dev</text>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile(new URL('../public/og.png', import.meta.url).pathname);
console.log('wrote public/og.png');
