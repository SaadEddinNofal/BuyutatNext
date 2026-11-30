export const platform = 'https://buyutat.com/';
// SITE_URL can explicitly select a future custom domain. Vercel supplies the
// actual trial deployment origin, so deployed metadata never defaults to localhost.
const vercelDomain =
  process.env.VERCEL_ENV === 'preview'
    ? process.env.VERCEL_URL
    : process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
export const siteUrl = new URL(
  process.env.SITE_URL || (vercelDomain ? `https://${vercelDomain}` : 'http://localhost:3000'),
);
if (
  !['http:', 'https:'].includes(siteUrl.protocol) ||
  siteUrl.pathname !== '/' ||
  siteUrl.search ||
  siteUrl.hash
) {
  throw new Error('SITE_URL must be an http(s) origin without a path, query or fragment.');
}
export const absolute = (path: string) => new URL(path, siteUrl).toString();
export const languageAlternates = {
  ar: absolute('/ar/'),
  en: absolute('/en/'),
  'x-default': absolute('/ar/'),
};
export const contacts = {
  email: 'Contact@buyutat.com',
  wael: '+963985225587',
  hussein: '+963998225563',
  whatsapp: 'https://wa.me/963985225587',
  husseinWhatsapp: 'https://wa.me/message/O4GYEI7BNNTCD1',
};
export const social = [
  { name: 'Instagram', url: 'https://www.instagram.com/buyutat_syr/' },
  { name: 'Facebook', url: 'https://www.facebook.com/share/1DV32qgCay/' },
  { name: 'YouTube', url: 'https://youtube.com/@buyutat' },
  { name: 'TikTok', url: 'https://www.tiktok.com/@buyutat' },
];
