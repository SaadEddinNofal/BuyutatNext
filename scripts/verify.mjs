import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync } from 'node:fs';
const origin = process.env.TEST_URL || 'http://localhost:3000';
const seoOrigin = process.env.SITE_URL || 'http://localhost:3000';
const report = [];
async function check(name, run) {
  try {
    await run();
    report.push({ name, pass: true });
    console.log('PASS', name);
  } catch (e) {
    report.push({ name, pass: false, error: e.message });
    console.error('FAIL', name, e.message);
  }
}
const pages = {};
for (const locale of ['ar', 'en']) {
  const response = await fetch(`${origin}/${locale}/`);
  pages[locale] = await response.text();
  await check(`${locale}: response and root language`, () => {
    assert.equal(response.status, 200);
    assert.match(
      pages[locale],
      new RegExp(`<html[^>]*lang="${locale}"[^>]*dir="${locale === 'ar' ? 'rtl' : 'ltr'}"`),
    );
  });
  await check(`${locale}: default platform view and working native search contract`, () => {
    assert.match(pages[locale], /data-view="simple"/);
    assert.doesNotMatch(pages[locale], /<canvas\b/);
    assert.match(pages[locale], /action="https:\/\/buyutat.com\/search-results\/"/);
    assert.match(pages[locale], /name="keyword"/);
  });
  await check(`${locale}: exactly one server-rendered H1 and all key sections`, () => {
    assert.equal((pages[locale].match(/<h1\b/g) || []).length, 1);
    for (const id of [
      'about',
      'features',
      'architecture',
      'damascus',
      'how',
      'platform',
      'faq',
      'contact',
    ])
      assert.ok(pages[locale].includes(`id="${id}"`), id);
    assert.equal((pages[locale].match(/<details\b/g) || []).length, 10);
    assert.equal((pages[locale].match(/data-room-index=/g) || []).length, 8);
  });
  await check(`${locale}: self canonical and reciprocal hreflang`, () => {
    assert.ok(pages[locale].includes(`rel="canonical" href="${seoOrigin}/${locale}/"`));
    for (const l of ['ar', 'en', 'x-default'])
      assert.ok(
        pages[locale].includes(`hrefLang="${l}" href="${seoOrigin}/${l === 'en' ? 'en' : 'ar'}/"`),
        l,
      );
  });
  await check(`${locale}: indexable and localized social metadata`, () => {
    assert.match(pages[locale], /name="robots" content="index, follow"/);
    assert.match(pages[locale], new RegExp(`share-${locale}\\.jpg`));
    assert.ok(!pages[locale].includes('noindex'));
  });
  await check(`${locale}: valid structured data matches visible FAQ and verified brand`, () => {
    const scripts = [
      ...pages[locale].matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs),
    ];
    assert.equal(scripts.length, 1);
    const graph = JSON.parse(scripts[0][1])['@graph'];
    assert.equal(graph.filter((x) => x['@type'] === 'Organization').length, 1);
    const faq = graph.find((x) => x['@type'] === 'FAQPage');
    assert.equal(faq.mainEntity.length, 6);
    for (const item of faq.mainEntity)
      assert.ok(pages[locale].includes(item.name.replaceAll('&', '&amp;')));
    assert.equal(graph.find((x) => x['@type'] === 'WebPage').inLanguage, locale);
    assert.ok(!graph.some((x) => x.aggregateRating || x.review));
  });
}
await check('Localized titles and descriptions differ', () => {
  for (const regex of [/<title>(.*?)<\/title>/, /<meta name="description" content="(.*?)"/])
    assert.notEqual(pages.ar.match(regex)?.[1], pages.en.match(regex)?.[1]);
});
await check('Root permanently redirects to Arabic', async () => {
  const r = await fetch(origin + '/', { redirect: 'manual' });
  assert.equal(r.status, 308);
  assert.ok(r.headers.get('location')?.endsWith('/ar/'));
});
await check('Unsupported locale is a real 404', async () => {
  assert.equal((await fetch(origin + '/fr/')).status, 404);
});
await check('Sitemap has four localized public entries with reciprocal alternates', async () => {
  const r = await fetch(origin + '/sitemap.xml');
  assert.equal(r.status, 200);
  const text = await r.text();
  assert.equal((text.match(/<url>/g) || []).length, 4);
  for (const l of ['ar', 'en']) {
    assert.ok(text.includes(`<loc>${seoOrigin}/${l}/</loc>`));
    assert.ok(text.includes(`<loc>${seoOrigin}/${l}/privacy/</loc>`));
  }
  assert.equal((text.match(/hreflang="x-default"/g) || []).length, 4);
});
await check('Both privacy pages have local canonicals and localized HTML', async () => {
  for (const l of ['ar', 'en']) {
    const r = await fetch(`${origin}/${l}/privacy/`);
    assert.equal(r.status, 200);
    const text = await r.text();
    assert.ok(text.includes(`href="${seoOrigin}/${l}/privacy/"`));
    assert.ok(text.includes(`lang="${l}"`));
  }
});
await check('Robots permits public content and references configured sitemap', async () => {
  const text = await (await fetch(origin + '/robots.txt')).text();
  assert.ok(text.includes('Allow: /'));
  assert.ok(text.includes(`Sitemap: ${seoOrigin}/sitemap.xml`));
  assert.ok(!text.includes('Disallow: /\n'));
});
await check('LLMs is public UTF-8 text with both languages and correct market', async () => {
  const r = await fetch(origin + '/llms.txt/');
  const text = await r.text();
  assert.equal(r.status, 200);
  assert.match(r.headers.get('content-type'), /text\/plain/);
  assert.ok(text.includes(`${seoOrigin}/ar/`) && text.includes(`${seoOrigin}/en/`));
  assert.match(text, /scroll-driven virtual home/);
  assert.doesNotMatch(text, /Damascus only/);
});
await check('Local visual assets respond successfully', async () => {
  for (const file of [
    'damascus.webp',
    'buyutat-logo.png',
    'buyutat-mark.png',
    'architecture-study.svg',
    'platform-home.jpg',
    'platform-listings.jpg',
    'buyutat-logo-light.png',
    'platform-search.jpg',
    'platform-property.jpg',
    'share-ar.jpg',
    'share-en.jpg',
  ])
    assert.equal((await fetch(origin + '/images/' + file)).status, 200, file);
});
mkdirSync('reports', { recursive: true });
writeFileSync(
  'reports/seo-verification.json',
  JSON.stringify(
    { testedAt: new Date().toISOString(), origin, seoOrigin, checks: report },
    null,
    2,
  ),
);
process.exitCode = report.every((x) => x.pass) ? 0 : 1;
