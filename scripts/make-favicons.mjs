// Generates PNG and ICO favicons from public/favicon.svg (the site logo).
// Run once after changing the logo: node scripts/make-favicons.mjs
import sharp from 'sharp';
import fs from 'node:fs';

const svg = fs.readFileSync('public/favicon.svg');
const png = (size, pad = 0, bg) => sharp(svg, { density: 1024 })
  .resize(size - pad * 2, size - pad * 2)
  .extend({ top: pad, bottom: pad, left: pad, right: pad, background: bg ?? { r: 0, g: 0, b: 0, alpha: 0 } })
  .flatten(bg ? { background: bg } : false)
  .png().toBuffer();

const navy = { r: 14, g: 23, b: 38, alpha: 1 };
fs.writeFileSync('public/favicon-32.png', await png(32));
fs.writeFileSync('public/apple-touch-icon.png', await png(180, 22, navy)); // iOS adds no padding of its own
fs.writeFileSync('public/icon-192.png', await png(192, 20, navy));
fs.writeFileSync('public/icon-512.png', await png(512, 52, navy));

// favicon.ico with 16 and 32 px PNG images inside (supported by all current browsers)
const imgs = [await png(16), await png(32)];
const header = Buffer.alloc(6); header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(imgs.length, 4);
let offset = 6 + 16 * imgs.length;
const dir = imgs.map((buf, i) => {
  const e = Buffer.alloc(16), s = [16, 32][i];
  e.writeUInt8(s, 0); e.writeUInt8(s, 1); e.writeUInt8(0, 2); e.writeUInt8(0, 3);
  e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6); e.writeUInt32LE(buf.length, 8); e.writeUInt32LE(offset, 12);
  offset += buf.length; return e;
});
fs.writeFileSync('public/favicon.ico', Buffer.concat([header, ...dir, ...imgs]));

fs.writeFileSync('public/site.webmanifest', JSON.stringify({
  name: 'Darko Engineering', short_name: 'Darko Eng.',
  icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }],
  theme_color: '#0E1726', background_color: '#0E1726', display: 'browser',
}, null, 2) + '\n');
console.log('favicons written');
