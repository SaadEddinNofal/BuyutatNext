import type { MetadataRoute } from 'next';
import { absolute } from '@/config/site';
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/api/', '/internal/'] },
    sitemap: absolute('/sitemap.xml'),
  };
}
