// Makes the view-only copies of the client's certificates for /certificates.
//
//   certificates-src/<id>.jpg|png   originals (git-ignored, never served)
//   src/assets/certificates/<id>.webp   what the site shows: at most 1200px, watermarked
//
// "View, not download": the site never links the original. A visitor can still screenshot a
// page; the watermark and reduced size make a copy unusable as a clean document.
// Usage: npm run certificates   (or: node scripts/watermark-certificates.mjs <srcDir> <outDir>)
import { mkdirSync, readdirSync, existsSync } from 'node:fs';
import { join, parse } from 'node:path';
import sharp from 'sharp'; // installed with vite-imagetools

const srcDir = process.argv[2] ?? 'certificates-src';
const outDir = process.argv[3] ?? 'src/assets/certificates';
const MAX = 1200;
const MARK = 'Lakshmi Lifts · for viewing only';

if (!existsSync(srcDir)) {
  console.log(`No ${srcDir}/ folder: nothing to do. Put the certificate scans there first.`);
  process.exit(0);
}
mkdirSync(outDir, { recursive: true });

/** A tile of diagonal text repeated across the whole certificate. */
function watermark(w, h) {
  const step = 260;
  const rows = [];
  for (let y = -h; y < h * 2; y += step) {
    for (let x = -w; x < w * 2; x += step * 2.2) {
      rows.push(`<text x="${x}" y="${y}">${MARK}</text>`);
    }
  }
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
      <g transform="rotate(-30 ${w / 2} ${h / 2})" fill="rgb(26,31,27)" fill-opacity="0.16"
         font-family="Arial, sans-serif" font-size="30" font-weight="600">${rows.join('')}</g>
    </svg>`,
  );
}

const files = readdirSync(srcDir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
for (const f of files) {
  const { name } = parse(f);
  const base = sharp(join(srcDir, f)).rotate().resize({
    width: MAX,
    height: MAX,
    fit: 'inside',
    withoutEnlargement: true,
  });
  const { data, info } = await base.toBuffer({ resolveWithObject: true });
  await sharp(data)
    .composite([{ input: watermark(info.width, info.height) }])
    .webp({ quality: 72 })
    .toFile(join(outDir, `${name}.webp`));
  console.log(`  ${f} → ${outDir}/${name}.webp (${info.width}×${info.height})`);
}
console.log(`Watermarked ${files.length} certificate(s).`);
