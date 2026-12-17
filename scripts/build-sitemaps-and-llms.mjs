import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const SITE_ORIGIN = 'https://cabivella.co.uk';
const DIST_DIR = path.resolve(process.cwd(), 'dist');
const HASH_STORE_PATH = path.resolve(process.cwd(), '.seo-lastmod-manifest.json');
const CATALOG_JSON_PATH = path.resolve(process.cwd(), 'src/catalog/verified-uk-catalog.json');

const previousManifest = fs.existsSync(HASH_STORE_PATH)
  ? JSON.parse(fs.readFileSync(HASH_STORE_PATH, 'utf8'))
  : {};
const nextManifest = {};
const todayIso = new Date().toISOString().slice(0, 10);

function resolveSemanticLastmod(canonicalPath, semanticPayload, fallbackVerifiedDate) {
  const hash = crypto.createHash('sha256').update(JSON.stringify(semanticPayload)).digest('hex');
  const prev = previousManifest[canonicalPath];
  if (prev && prev.hash === hash) {
    nextManifest[canonicalPath] = prev;
    return prev.lastmod;
  }
  const updatedDate = fallbackVerifiedDate || todayIso;
  nextManifest[canonicalPath] = { hash, lastmod: updatedDate };
  return updatedDate;
}

const catalog = JSON.parse(fs.readFileSync(CATALOG_JSON_PATH, 'utf8'));

// 1. Product Sitemap (with <image:image> — Canonical HTTP 200 records only)
const productUrlEntries = catalog.products.map((p) => {
  const loc = `${SITE_ORIGIN}${p.canonicalPath}`;
  const lastmod = resolveSemanticLastmod(
    p.canonicalPath,
    {
      name: p.name,
      exteriorMm: p.exteriorMm,
      netApplianceClearanceMm: p.netApplianceClearanceMm,
      engineering: p.engineering,
      commercial: p.commercial,
      uniqueEditorialCopy: p.uniqueEditorialCopy,
    },
    p.lastVerifiedDate
  );

  const imagesXml = p.media
    .map(
      (img) => `    <image:image>
      <image:loc>${SITE_ORIGIN}${img.srcFallbackJpg}</image:loc>
      <image:title>${escapeXml(p.name)} (${escapeXml(p.sku)})</image:title>
      <image:caption>${escapeXml(img.alt)}</image:caption>
    </image:image>`
    )
    .join('\n');

  return `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
${imagesXml}
  </url>`;
});

const sitemapProductsXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${productUrlEntries.join('\n')}
</urlset>\n`;

// 2. Core & Guide Sitemap
const coreUrlEntries = catalog.corePages.map((page) => {
  const loc = `${SITE_ORIGIN}${page.canonicalPath}`;
  const lastmod = resolveSemanticLastmod(page.canonicalPath, page, page.lastVerifiedDate);
  return `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`;
});

const sitemapCoreXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${coreUrlEntries.join('\n')}
</urlset>\n`;

const sitemapIndexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${SITE_ORIGIN}/sitemap-core.xml</loc>
    <lastmod>${todayIso}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${SITE_ORIGIN}/sitemap-products.xml</loc>
    <lastmod>${todayIso}</lastmod>
  </sitemap>
</sitemapindex>\n`;

// 3. 100% Open robots.txt for Search & AI Answer Engines
const robotsTxt = `User-agent: Googlebot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Bingbot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: GPTBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Applebot-Extended
Allow: /

User-agent: *
Allow: /
Disallow: /api/
Disallow: /*?q=*
Disallow: /*?quote=*
Disallow: /*?filter=*

Sitemap: ${SITE_ORIGIN}/sitemap-index.xml
`;

// 4. Machine-readable llms.txt derived from verified catalog
const llmsTxt = `# Cabivella UK (${SITE_ORIGIN})
> Direct workshop-to-UK manufacturer of made-to-measure kitchens, 18mm Grade-A full-MDF home coffee corners, bathroom vanities, and period alcove cabinetry. All specifications in millimetres (mm) and priced in GBP (£).

## Core Collections
${catalog.corePages.map((c) => `- [${c.title}](${SITE_ORIGIN}${c.canonicalPath}): ${c.summary}`).join('\n')}

## Verified Product Specifications (${catalog.products.length} Active UK Models)
${catalog.products
  .map((p) => {
    const priceLabel =
      p.commercial.pricing.mode === 'PUBLISHED_GBP_BAND'
        ? `£${p.commercial.pricing.lowGbp}–£${p.commercial.pricing.highGbp} GBP`
        : 'Itemised GBP quote from architectural drawings';
    return `- [${p.name} (${p.sku})](${SITE_ORIGIN}${p.canonicalPath}): ${p.exteriorMm.width}W × ${p.exteriorMm.depth}D × ${p.exteriorMm.height}H mm | ${p.engineering.carcassSubstrate} | Lead time: ${p.commercial.leadTimeWeeks.min}–${p.commercial.leadTimeWeeks.max} weeks | ${priceLabel}`;
  })
  .join('\n')}
`;

fs.mkdirSync(DIST_DIR, { recursive: true });
fs.writeFileSync(path.join(DIST_DIR, 'sitemap-products.xml'), sitemapProductsXml, 'utf8');
fs.writeFileSync(path.join(DIST_DIR, 'sitemap-core.xml'), sitemapCoreXml, 'utf8');
fs.writeFileSync(path.join(DIST_DIR, 'sitemap-index.xml'), sitemapIndexXml, 'utf8');
fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapIndexXml, 'utf8');
fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), robotsTxt, 'utf8');
fs.writeFileSync(path.join(DIST_DIR, 'llms.txt'), llmsTxt, 'utf8');
fs.writeFileSync(HASH_STORE_PATH, JSON.stringify(nextManifest, null, 2), 'utf8');

console.log(`✅ Generated sitemap-index.xml, sitemap-core.xml (${coreUrlEntries.length} URLs), sitemap-products.xml (${productUrlEntries.length} URLs), robots.txt, and llms.txt in dist/`);

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}
