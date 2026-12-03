import { absolute, contacts, platform } from '@/config/site';
export const dynamic = 'force-static';
export function GET() {
  return new Response(
    `# Buyutat | بيوتات للعقارات

> Buyutat is a real estate discovery platform. بيوتات منصة لاكتشاف العقارات.

This is the bilingual brand and marketing website. The existing property platform handles listings, search, property details and advertiser contact. The marketing website does not store or manage property listings.

## Official pages
- [Arabic brand website](${absolute('/ar/')})
- [English brand website](${absolute('/en/')})
- [Existing property platform](${platform})
- [Property search](${platform}search-results/)

## Market and services
Residential and commercial property discovery, sale and rental listings, location and property filters, listing photographs and advertiser-provided details. Available locations, categories and listings must be checked on the current property platform. Confirm advertised details with the advertiser.

## Contact
- Email: ${contacts.email}
- المهندس وائل ذو الغنى: ${contacts.wael}
- الأستاذ حسين الأغبر: ${contacts.hussein}

## Language availability
Arabic: /ar/ (RTL). English: /en/ (LTR). Both are independently written, server-rendered versions of this marketing experience.

## Source scope
First-party brand information, not an independent ranking. No claims of verified listings, guaranteed availability, awards or market leadership. The fast, server-rendered platform presentation is the default view, including on mobile. WebGL loads only after an explicit visitor request. The optional scroll-driven virtual home is illustrative, not a listed property. Its rooms introduce the brand, features, search journey, actual platform, FAQ and contact. Both views use the same content. This file does not guarantee AI indexing or recommendations.
`,
    {
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Content-Type-Options': 'nosniff' },
    },
  );
}
