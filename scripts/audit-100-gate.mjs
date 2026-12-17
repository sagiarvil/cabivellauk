import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const SITE_ORIGIN = 'https://cabivella.co.uk';
const MAX_JACCARD_SIMILARITY = 0.35;

const FORBIDDEN_SUBSTRINGS = [
  'Middle East & North Africa',
  'Francophone Markets',
  'Maroc · Tunisie · Algérie',
  '/materials-supply/',
  'GOOGLE_EXTENDED_OPT_OUT',
  'noai',
];

const INTENTIONAL_NOINDEX_ROUTES = new Set(['/search/', '/thank-you/', '/404.html']);
const failures = [];
const htmlPages = new Map(); // routePath -> html
const titles = new Map();
const descriptions = new Map();
const pageShingles = [];

function collectHtml(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) collectHtml(full);
    else if (entry.name === 'index.html') {
      const relDir = path.relative(DIST_DIR, path.dirname(full)).replace(/\\/g, '/');
      const route = relDir === '' ? '/' : `/${relDir}/`;
      htmlPages.set(route, fs.readFileSync(full, 'utf8'));
    }
  }
}

function makeShingles(text, k = 4) {
  const mainMatch = text.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  const bodyHtml = mainMatch ? mainMatch[1] : text;
  const words = bodyHtml
    .toLowerCase()
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<header[\s\S]*?<\/header>/gi, ' ')
    .replace(/<footer[\s\S]*?<\/footer>/gi, ' ')
    .replace(/<nav[\s\S]*?<\/nav>/gi, ' ')
    .replace(/<form[\s\S]*?<\/form>/gi, ' ')
    .replace(/<section[^>]+class="[^"]*cb-grounding-band[^"]*"[\s\S]*?<\/section>/gi, ' ')
    .replace(/<section[^>]+id=["']enquire-form["'][\s\S]*?<\/section>/gi, ' ')
    .replace(/<section[^>]+class="[^"]*(?:model-companions|cc-related-section)[^"]*"[\s\S]*?<\/section>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[^a-z0-9£]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  const set = new Set();
  for (let i = 0; i <= words.length - k; i++) {
    set.add(words.slice(i, i + k).join(' '));
  }
  return set;
}

function jaccard(a, b) {
  if (!a.size || !b.size) return 0;
  let intersection = 0;
  for (const item of a) if (b.has(item)) intersection++;
  return intersection / (a.size + b.size - intersection);
}

collectHtml(DIST_DIR);

// 1. Sitemap verification: Every <loc> must have a physical HTML page in dist/
for (const smName of ['sitemap-core.xml', 'sitemap-products.xml']) {
  const smPath = path.join(DIST_DIR, smName);
  if (!fs.existsSync(smPath)) {
    failures.push(`[MISSING_SITEMAP] ${smName} has not been generated.`);
    continue;
  }
  const xml = fs.readFileSync(smPath, 'utf8');
  for (const [, loc] of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    if (!loc.startsWith(SITE_ORIGIN)) {
      failures.push(`[SITEMAP_NON_HTTPS_ORIGIN] ${loc}`);
      continue;
    }
    const route = loc.slice(SITE_ORIGIN.length);
    if (!htmlPages.has(route)) {
      failures.push(`[SITEMAP_DEAD_LOC] ${route} in ${smName} has no physical HTML page.`);
    }
  }
}

// 2. Technical SEO, CWV image dimensions, and internal link graph checks per page
for (const [route, html] of htmlPages.entries()) {
  for (const banned of FORBIDDEN_SUBSTRINGS) {
    if (html.includes(banned)) {
      failures.push(`[CONTAMINATION] Forbidden string "${banned}" found in ${route}`);
    }
  }

  const rawTitle = html.match(/<title>([^<]+)<\/title>/i)?.[1]?.trim();
  const title = rawTitle ? rawTitle.replace(/&amp;/g, '&') : undefined;
  const desc = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']+)["']/i)?.[1]?.trim();
  const canonical = html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i)?.[1]?.trim();
  const robots = html.match(/<meta\s+name=["']robots["']\s+content=["']([^"']+)["']/i)?.[1]?.trim();
  const h1Count = (html.match(/<h1[\s>]/gi) || []).length;

  if (!title || title.length < 30 || title.length > 65) {
    failures.push(`[TITLE_BOUNDS] ${route} title length outside 30-65 chars (${title ? title.length : 0}): "${title ?? 'NONE'}"`);
  } else {
    if (titles.has(title)) failures.push(`[DUPLICATE_TITLE] ${route} == ${titles.get(title)}`);
    titles.set(title, route);
  }

  if (!desc || desc.length < 110 || desc.length > 165) {
    failures.push(`[META_DESC_BOUNDS] ${route} description outside 110-165 chars (${desc ? desc.length : 0}).`);
  } else {
    if (descriptions.has(desc)) failures.push(`[DUPLICATE_DESC] ${route} == ${descriptions.get(desc)}`);
    descriptions.set(desc, route);
  }

  if (canonical !== `${SITE_ORIGIN}${route}`) {
    failures.push(`[CANONICAL_MISMATCH] ${route} expected: ${SITE_ORIGIN}${route}, found: ${canonical}`);
  }

  if (INTENTIONAL_NOINDEX_ROUTES.has(route)) {
    if (!robots || !robots.includes('noindex')) {
      failures.push(`[UTILITY_PAGE_MISSING_NOINDEX] ${route} should have noindex.`);
    }
  } else if (!robots || robots.includes('noindex')) {
    failures.push(`[INDEXABLE_PAGE_NOINDEX] ${route} has unintended noindex directive.`);
  }

  if (h1Count !== 1) {
    failures.push(`[H1_VIOLATION] ${route} has ${h1Count} H1 tags (must be exactly 1).`);
  }

  // Image width/height/alt check for CLS = 0.000
  for (const [imgTag] of html.matchAll(/<img\b[^>]*>/gi)) {
    if (!/\bwidth=["']\d+["']/i.test(imgTag) || !/\bheight=["']\d+["']/i.test(imgTag)) {
      failures.push(`[CLS_IMAGE_DIMENSIONS] Missing width/height on <img> in ${route}: ${imgTag.slice(0, 80)}`);
    }
    const isDecorative = /\baria-hidden=["']true["']/i.test(imgTag) && /\balt=["']["']/i.test(imgTag);
    if (!isDecorative && !/\balt="[^"]{10,}"/i.test(imgTag) && !/\balt='[^']{10,}'/i.test(imgTag)) {
      failures.push(`[WEAK_IMAGE_ALT] Missing/weak alt text on <img> in ${route}: ${imgTag.slice(0, 80)}`);
    }
  }

  // Broken internal links check
  for (const [, href] of html.matchAll(/<a\b[^>]*\bhref=["'](\/[^"'#?]*)["']/gi)) {
    if (href.startsWith('/api/') || href.startsWith('/assets/')) continue;
    const normalizedHref = href.endsWith('/') ? href : `${href}/`;
    if (!htmlPages.has(normalizedHref)) {
      failures.push(`[BROKEN_INTERNAL_LINK] ${route} -> ${href} target does not exist!`);
    }
  }

  // JSON-LD validation & fake 0 GBP / orphan graph check
  const jsonBlocks = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  if (jsonBlocks.length === 0) failures.push(`[MISSING_JSONLD] ${route}`);
  for (const [, block] of jsonBlocks) {
    try {
      const parsed = JSON.parse(block);
      const serialized = JSON.stringify(parsed);
      if (/"(price|lowPrice)"\s*:\s*"?(0|0\.00)"?/.test(serialized)) {
        failures.push(`[FAKE_ZERO_PRICE] 0 GBP detected in schema on ${route}.`);
      }
      if (!serialized.includes('"@id":"https://cabivella.co.uk/#organization"')) {
        failures.push(`[ORPHAN_ENTITY_GRAPH] Missing #organization @id link in schema on ${route}.`);
      }
    } catch (err) {
      failures.push(`[INVALID_JSONLD] ${route}: ${err.message}`);
    }
  }

  // Near-duplicate content (Doorway / Scaled Content) detection
  const shingles = makeShingles(html);
  for (const prev of pageShingles) {
    const sim = jaccard(shingles, prev.shingles);
    if (sim > MAX_JACCARD_SIMILARITY) {
      failures.push(
        `[NEAR_DUPLICATE_CONTENT] ${route} and ${prev.route} share ${(sim * 100).toFixed(1)}% text similarity (Limit: 35%).`
      );
    }
  }
  pageShingles.push({ route, shingles });
}

if (failures.length > 0) {
  console.error(`\n⛔ 100/100 SEO RELEASE GATE FAILED (${failures.length} Violations):\n`);
  for (const f of failures) console.error(`  • ${f}`);
  process.exit(1);
}

console.log(`✅ 100/100 SEO & AI AUDIT PASSED: ${htmlPages.size} pages verified with zero errors.`);
