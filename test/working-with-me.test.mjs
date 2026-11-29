// Checks the statically exported "Working with me" page
// (out/working-with-me/index.html), i.e. what visitors get.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(
  new URL('../out/working-with-me/index.html', import.meta.url),
  'utf8',
);

// The page copy only: <main> if the layout has one, else the whole body.
const main = (html.match(/<main[^>]*>([\s\S]*?)<\/main>/) ?? [null, html])[1];

const text = main
  .replace(/<!-- -->/g, '')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&#x27;|&#39;/g, "'")
  .replace(/&quot;/g, '"')
  .replace(/&amp;/g, '&')
  .replace(/\s+/g, ' ');

test('has the four sections, in order', () => {
  const headings = [...main.matchAll(/<h2>([\s\S]*?)<\/h2>/g)].map(([, h]) =>
    h.replace(/<!-- -->/g, '').replace(/&#x27;|&#39;/g, "'"),
  );
  assert.deepEqual(headings, [
    "If you're sending me something",
    "If I'm sending you something",
    'How I think about the work',
    'Reach me',
  ]);
});

// Owner decision: no em dashes in the copy.
test('copy has no em dashes', () => {
  assert.doesNotMatch(text, /—/);
});

test('says that I question the problem', () => {
  assert.match(text, /I question the problem a lot\./);
  assert.match(text, /So bear with me :\)/);
});

test('says that I like distractions and how I handle them', () => {
  assert.match(text, /I like distractions\./);
  assert.match(text, /If you see me drift, pull me back\./);
});

// The first section says when the questions come; the reason is given once,
// under "How I think about the work".
test('says when the questions come', () => {
  assert.match(text, /Most of my questions come before I start/);
});

test('Discord handle is listed', () => {
  assert.match(main, /<code>izman48<\/code>/);
});
