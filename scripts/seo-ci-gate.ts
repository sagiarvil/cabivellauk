import * as fs from 'fs';
import * as path from 'path';
import { execSync } from 'child_process';
import { CABIVELLA_PAGES } from '../src/seo/registry';

const ROOT_DIR = process.cwd();
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

console.log('🛡️ [REAL-SEO-2026 UK] Executing English-Only SEO & LLMs Gates...\n');

let failed = false;
function assertGate(gateId: string, description: string, condition: boolean, details?: string) {
  if (condition) {
    console.log(`  ✅ [${gateId}] PASS: ${description}`);
  } else {
    console.error(`  ❌ [${gateId}] FAIL: ${description}${details ? ` -> ${details}` : ''}`);
    failed = true;
  }
}

// G1: Self-referencing canonical routes & strictly en-GB
const canonicalValid = CABIVELLA_PAGES.every((p) => p.canonicalRoute === p.route && p.locale === 'en-GB');
assertGate('G1', 'All registry pages use en-GB and self-referencing canonical routes', canonicalValid);

// G3: Anti-Cannibalization
const intents = CABIVELLA_PAGES.map((p) => p.primaryIntent.toLowerCase().trim());
assertGate('G3', 'All registry pages have distinct primary search intent', intents.length === new Set(intents).size);

// G4: Clean Lean LLMs.txt & Full Corpus (No fragmented /llms/*, /mcp/, or agent.txt bloat)
const llmsTxtPath = path.join(PUBLIC_DIR, 'llms.txt');
const llmsFullPath = path.join(PUBLIC_DIR, 'llms-full.txt');
const llmsExists = fs.existsSync(llmsTxtPath) && fs.existsSync(llmsFullPath);
const llmsSizeOk = llmsExists && Buffer.byteLength(fs.readFileSync(llmsTxtPath, 'utf-8'), 'utf-8') < 14336;
const bloatGone =
  !fs.existsSync(path.join(PUBLIC_DIR, 'mcp')) &&
  !fs.existsSync(path.join(PUBLIC_DIR, 'llms')) &&
  !fs.existsSync(path.join(PUBLIC_DIR, 'agent.txt')) &&
  !fs.existsSync(path.join(PUBLIC_DIR, '.well-known/agent.json')) &&
  !fs.existsSync(path.join(PUBLIC_DIR, 'materials-supply'));
assertGate('G4', 'Single clean /llms.txt (<14KB) & /llms-full.txt present; legacy /mcp, /llms/*, /agent.txt, /materials-supply removed', llmsExists && llmsSizeOk && bloatGone);

// G5: IndexNow key present in public root
const indexNowFile = fs
  .readdirSync(PUBLIC_DIR)
  .find((f) => /^[a-zA-Z0-9]{16,}\.txt$/.test(f) && f !== 'robots.txt' && f !== 'llms.txt' && f !== 'llms-full.txt');
assertGate('G5', 'Valid IndexNow verification key file exists in root', !!indexNowFile, indexNowFile);

// G6: No future timestamps
const now = Date.now();
const noFutureDates = CABIVELLA_PAGES.every((p) => new Date(p.publishedAt).getTime() <= now && new Date(p.modifiedAt).getTime() <= now);
assertGate('G6', 'No future timestamps in publishedAt or modifiedAt', noFutureDates);

// G7: Strict English-Only Footprint (Zero /ar, /fr, /de, /nl directories)
const nonEnglishPurged = ['ar', 'fr', 'de', 'nl'].every((lang) => !fs.existsSync(path.join(PUBLIC_DIR, lang)));
assertGate('G7', 'Non-English hubs (/ar, /fr, /de, /nl) completely removed', nonEnglishPurged);

// G8: Title & Meta Description Bounds
const badTitles = CABIVELLA_PAGES.filter((p) => p.title.length < 30 || p.title.length > 70).map((p) => `${p.route} (${p.title.length})`);
const badDescs = CABIVELLA_PAGES.filter((p) => p.metaDescription.length < 80 || p.metaDescription.length > 160).map((p) => `${p.route} (${p.metaDescription.length})`);
assertGate('G8', 'Registry titles (30–70 chars) and meta descriptions (80–160 chars) valid', badTitles.length === 0 && badDescs.length === 0, [...badTitles, ...badDescs].join('; '));

// G9: Feeds & Sitemaps
const feedsOk = ['feed.xml', 'atom.xml', 'feed.json', 'mobile/feed.xml', 'sitemap.xml', 'sitemap-core.xml', 'sitemap-cabinetry.xml', 'sitemap-coffee-corners.xml'].every((f) =>
  fs.existsSync(path.join(PUBLIC_DIR, f))
);
assertGate('G9', 'RSS/Atom/JSON feeds and 3-tier XML image sitemaps exist', feedsOk);

// G16: Favicon & WebManifest
const faviconsOk = ['favicon-48x48.png', 'favicon-96x96.png', 'favicon-192x192.png', 'favicon.ico', 'site.webmanifest'].every((f) =>
  fs.existsSync(path.join(PUBLIC_DIR, f))
);
assertGate('G16', 'Google SERP favicon suite (48/96/192/ico) and site.webmanifest present', faviconsOk);

// G20: Humanizer Prose Gate
let humanizerOk = true;
try {
  execSync('python3 scripts/humanizer_engine.py public/llms.txt', { stdio: 'pipe' });
} catch {
  humanizerOk = false;
}
assertGate('G20', 'Humanizer prose audit passes on public/llms.txt', humanizerOk);

// G21: Zero Fake Entities, Fake Reviews, or Unpriced Product Schemas in Registry
const cleanRegistry = CABIVELLA_PAGES.every((p) => {
  const s = JSON.stringify(p).toLowerCase();
  return !s.includes('q11589432') && !s.includes('/g/11c5_cabivella') && !s.includes('aggregaterating') && !s.includes('"type":"product"');
});
assertGate('G21', 'Zero fake entity IDs, fake AggregateRating, or unpriced Product schema types in registry', cleanRegistry);

// G22: Clean robots.txt policy (no /_astro/ block, Sitemap directive present)
const robotsTxtPath = path.join(PUBLIC_DIR, 'robots.txt');
const robotsTxt = fs.existsSync(robotsTxtPath) ? fs.readFileSync(robotsTxtPath, 'utf-8') : '';
const robotsValid =
  robotsTxt.includes('Sitemap: https://cabivella.co.uk/sitemap.xml') &&
  !robotsTxt.includes('Disallow: /_astro/') &&
  !robotsTxt.includes('sitemap-materials.xml');
assertGate('G22', 'robots.txt references /sitemap.xml and does not block /_astro/ assets', robotsValid);

// G23: Legacy standalone HTML migrated into Astro pages (no duplicate raw HTML overrides in public/)
const legacyPublicHtmlRemoved = ['our-team/index.html', 'international-delivery/index.html', 'trade/europe/index.html'].every(
  (rel) => !fs.existsSync(path.join(PUBLIC_DIR, rel))
);
const migratedAstroExists = ['our-team/index.astro', 'international-delivery/index.astro', 'trade/europe/index.astro'].every((rel) =>
  fs.existsSync(path.join(ROOT_DIR, 'src/pages', rel))
);
assertGate('G23', 'Migrated Astro pages exist without duplicate raw HTML files in public/', legacyPublicHtmlRemoved && migratedAstroExists);

// G24: Consent Mode + zero personal forbidden email in source/functions
const seoHeadSrc = fs.readFileSync(path.join(ROOT_DIR, 'src/components/SEOHead.astro'), 'utf-8');
const enquiriesFnSrc = fs.readFileSync(path.join(ROOT_DIR, 'functions/api/enquiries.ts'), 'utf-8');
const hasConsentDefault = seoHeadSrc.includes("gtag('consent', 'default'") && seoHeadSrc.includes('analytics_storage');
const noForbiddenEmail = !enquiriesFnSrc.includes('barisbagirlar@gmail.com');
assertGate('G24', 'Consent Mode v2 defaults configured and forbidden notification fallback removed', hasConsentDefault && noForbiddenEmail);

console.log('\n-----------------------------------------------------------');
if (failed) {
  console.error('🚫 SEO CI Gates FAILED.');
  process.exit(1);
} else {
  console.log('✅ ALL REAL-SEO-2026 UK SEO CI GATES PASSED (0 ERRORS).\n');
  process.exit(0);
}
