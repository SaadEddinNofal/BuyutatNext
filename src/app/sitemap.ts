import type { MetadataRoute } from 'next';
import { absolute, languageAlternates } from '@/config/site';
export default function sitemap(): MetadataRoute.Sitemap {
  return ['ar', 'en'].flatMap((locale) => [
    { url: absolute(`/${locale}/`), alternates: { languages: languageAlternates } },
    {
      url: absolute(`/${locale}/privacy/`),
      alternates: {
        languages: {
          ar: absolute('/ar/privacy/'),
          en: absolute('/en/privacy/'),
          'x-default': absolute('/ar/privacy/'),
        },
      },
    },
  ]);
}
