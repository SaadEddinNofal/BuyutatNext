import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';
await sharp('public/images/damascus-original.png')
  .resize({ width: 2400, withoutEnlargement: true })
  .webp({ quality: 86 })
  .toFile('public/images/damascus.webp');
const originalLogo = await readFile('assets/source/buyutat-bilingual.svg', 'utf8');
console.log('Logo fill colors:', [
  ...new Set([...originalLogo.matchAll(/fill="([^"]+)"/g)].map((x) => x[1])),
]);
const lightLogo = originalLogo.replace(/fill="#[a-fA-F0-9]{6}"/g, () => 'fill="#24372c"');
// The logo mark is an embedded untouched official PNG; only outlined text fill is adapted for a light surface.
await sharp(Buffer.from(lightLogo)).png().toFile('public/images/buyutat-logo-light.png');
for (const lang of ['ar', 'en']) {
  const title = lang === 'ar' ? 'بيوتات للعقارات' : 'BUYUTAT REAL ESTATE';
  const subtitle =
    lang === 'ar' ? 'افتح الباب إلى مساحتك القادمة' : 'Step inside. Discover your next space.';
  const layer = Buffer.from(
    `<svg width="1200" height="630"><rect width="1200" height="630" fill="#102820" fill-opacity=".76"/><path d="M70 478h1060" stroke="#d2c48d" stroke-opacity=".5"/><text x="70" y="380" fill="#f4f1e4" font-family="Arial" font-size="54">${title}</text><text x="70" y="435" fill="#d6d0ae" font-family="Arial" font-size="27">${subtitle}</text><text x="70" y="530" fill="#e4d88f" font-family="Arial" font-size="20">BUYUTAT.COM  /  STEP INSIDE</text></svg>`,
  );
  const mark = await sharp('public/images/buyutat-mark.png')
    .resize({ height: 140 })
    .png()
    .toBuffer();
  await sharp('public/images/house-entry.svg')
    .resize(1200, 630, { fit: 'cover' })
    .composite([{ input: layer }, { input: mark, left: 70, top: 70 }])
    .jpeg({ quality: 88 })
    .toFile(`public/images/share-${lang}.jpg`);
}
await writeFile(
  'public/images/README.txt',
  `ASSET PROVENANCE\nOfficial logo files copied from the user's Buyutat brand folder and previously approved bilingual logo. Light version changes text fill only; the yellow mark remains untouched.\nDamascus photograph: https://buyutat.com/wp-content/uploads/2025/10/Screenshot-2025-06-22-at-12.45.08-AM-2-2-1-1-1-1-1-1-1.png — existing official-site asset, downloaded 2026-11-29. Original retained; WebP derivative locally optimized. Source ownership/third-party license should be reconfirmed before future public deployment.\nPlatform screenshots: actual buyutat.com interfaces captured 2026-11-29, cropped below the logged-in toolbar. No fabricated listings or screenshots.\nhouse-entry.svg: original code-drawn entrance illustration for the scroll-driven house.\narchitecture-study.svg: original code-drawn illustrative architectural concept created for this project, not an official property.\nshare-ar.jpg and share-en.jpg: local derivatives of the official mark and original illustrative house-entry.svg.\n`,
);
