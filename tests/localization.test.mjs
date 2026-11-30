import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const ar = JSON.parse(readFileSync(new URL('../src/messages/ar.json', import.meta.url), 'utf8'));
const en = JSON.parse(readFileSync(new URL('../src/messages/en.json', import.meta.url), 'utf8'));
function leaves(value, path = '') {
  return Object.entries(value).flatMap(([k, v]) =>
    typeof v === 'string' ? [[path + k, v]] : leaves(v, path + k + '.'),
  );
}
test('Both locales contain exactly the same translation keys, with no empty copy', () => {
  const a = leaves(ar),
    e = leaves(en);
  assert.deepEqual(
    a.map((x) => x[0]),
    e.map((x) => x[0]),
  );
  for (const [key, value] of [...a, ...e]) assert.ok(value.trim(), key);
});
test('Metadata is independently localized without an exclusive geographic claim', () => {
  assert.notEqual(ar.meta.title, en.meta.title);
  assert.notEqual(ar.meta.description, en.meta.description);
  assert.doesNotMatch(JSON.stringify(ar), /دمشق فقط|مدينة دمشق فقط/);
  assert.doesNotMatch(JSON.stringify(en), /Damascus only|other governorates/);
  assert.equal(ar.house.rooms.length, 8);
  assert.equal(en.house.rooms.length, 8);
});
test('FAQs and architectural concept carry accurate limitations in both languages', () => {
  assert.equal(ar.faq.items.length, 6);
  assert.equal(en.faq.items.length, 6);
  assert.match(en.architecture.disclaimer, /Not an actual/);
  assert.match(ar.architecture.disclaimer, /لا يمثّل/);
  assert.match(en.house.concept, /not a property/);
  assert.match(ar.house.concept, /ليس عقاراً/);
  assert.match(en.preview.note, /may change/);
});
