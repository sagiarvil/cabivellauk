import * as fs from 'fs';
import * as path from 'path';
import * as crypto from 'crypto';
import { CABIVELLA_PAGES, getPageRecord } from '../src/seo/registry';
import { buildRssFeed, buildAtomFeed, buildJsonFeed, buildMobileFeed } from '../src/seo/feed-builder';
import { collectionsData } from '../src/data/collections';
import { modelsData } from '../src/data/models';
import { coffeeCornersModels } from '../src/data/coffee-corners-models';

const ORIGIN = 'https://cabivella.co.uk';
const TODAY_ISO = new Date().toISOString().slice(0, 10);
const ROOT_DIR = process.cwd();
const publicDir = path.resolve(ROOT_DIR, 'public');
const distDir = path.resolve(ROOT_DIR, 'dist');
const mobileDir = path.join(publicDir, 'mobile');
const manifestPath = path.resolve(ROOT_DIR, 'src', 'seo', 'lastmod-manifest.json');
const isSyncDist = process.argv.includes('--sync-dist');

const MAX_SITEMAP_URLS = 50000;
const MAX_SITEMAP_BYTES = 52428800;

if (!fs.existsSync(mobileDir)) {
  fs.mkdirSync(mobileDir, { recursive: true });
}

interface LastmodEntry {
  contentHash: string;
  lastmod: string;
}

type LastmodManifest = Record<string, LastmodEntry>;

function loadLastmodManifest(): LastmodManifest {
  if (!fs.existsSync(manifestPath)) return {};
  try {
    const parsed = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveLastmodManifest(manifest: LastmodManifest) {
  const sorted: LastmodManifest = {};
  for (const key of Object.keys(manifest).sort()) {
    sorted[key] = manifest[key];
  }
  fs.writeFileSync(manifestPath, JSON.stringify(sorted, null, 2) + '\n', 'utf-8');
}

function xmlEscape(value: string): string {
  return value
    .replace(/&(?!(amp|lt|gt|quot|apos);)/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&pound;/g, '£')
    .replace(/&ndash;/g, '–')
    .replace(/&mdash;/g, '—')
    .replace(/&bull;/g, '•');
}

function computeMeaningfulHtmlHash(html: string): string {
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const descMatch = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i);
  const canonMatch = html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']*)["']/i);
  const mainMatch = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  const jsonLdMatches = Array.from(html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)).map(
    (m) => m[1]
  );

  // Strip Astro scoped CSS data attributes and dynamic Vite script hashes so CSS-only rebuilds never trigger fake lastmod bumps
  const mainClean = (mainMatch ? mainMatch[1] : '')
    .replace(/\sdata-astro-cid-[a-z0-9]+(?:="[^"]*")?/gi, '')
    .replace(/\s+/g, ' ')
    .trim();

  const fingerprint = JSON.stringify({
    title: titleMatch ? titleMatch[1].trim() : '',
    description: descMatch ? descMatch[1].trim() : '',
    canonical: canonMatch ? canonMatch[1].trim() : '',
    jsonLd: jsonLdMatches,
    main: mainClean
  });

  return crypto.createHash('sha256').update(fingerprint).digest('hex').slice(0, 16);
}

interface SitemapImage {
  loc: string;
  title: string;
}

type ImageMap = Map<string, SitemapImage[]>;

function addImageToRoute(map: ImageMap, route: string, src: string, title: string, verifyInDir?: string) {
  if (!src) return;
  let rel = src.trim();
  if (rel.startsWith('data:') || rel.startsWith('blob:')) return;
  if (rel.startsWith(ORIGIN)) {
    rel = rel.slice(ORIGIN.length);
  } else if (/^https?:\/\//i.test(rel)) {
    return;
  }
  if (!rel.startsWith('/')) rel = `/${rel}`;
  const cleanRel = rel.split('?')[0].split('#')[0];
  if (cleanRel.toLowerCase().endsWith('.svg')) return;
  if (cleanRel.includes('cabivella-crest') || cleanRel.includes('favicon')) return;

  if (verifyInDir) {
    const localDiskPath = path.join(verifyInDir, decodeURIComponent(cleanRel.replace(/^\/+/, '')));
    if (!fs.existsSync(localDiskPath)) return;
  }

  const list = map.get(route) || [];
  if (!list.some((item) => item.loc === `${ORIGIN}${cleanRel}`)) {
    list.push({
      loc: `${ORIGIN}${cleanRel}`,
      title: (title || 'Cabivella UK Bespoke Cabinetry').trim()
    });
    map.set(route, list);
  }
}

// 1. Syndication Feeds
fs.writeFileSync(path.join(publicDir, 'feed.xml'), buildRssFeed(CABIVELLA_PAGES), 'utf-8');
fs.writeFileSync(path.join(publicDir, 'atom.xml'), buildAtomFeed(CABIVELLA_PAGES), 'utf-8');
fs.writeFileSync(path.join(publicDir, 'feed.json'), buildJsonFeed(CABIVELLA_PAGES), 'utf-8');
fs.writeFileSync(path.join(mobileDir, 'feed.xml'), buildMobileFeed(CABIVELLA_PAGES), 'utf-8');

// 2. Lean UK English /llms.txt (Single canonical root index derived from primary data)
const activeModelSlugs = new Set<string>();
for (const cat of Object.values(collectionsData)) {
  for (const s of cat.modelSlugs) {
    if (modelsData[s]) activeModelSlugs.add(`${cat.slug}:${s}`);
  }
}

const llmsRoot = `# Cabivella UK: Bespoke Kitchens, Coffee Corners & Fitted Cabinetry

> Canonical Origin: ${ORIGIN}
> Primary Market & Language: United Kingdom (en-GB)
> Contact: enquiries@cabivella.co.uk | WhatsApp: +44 7898 262110 | ${ORIGIN}/enquire/

Cabivella designs and fabricates bespoke UK architectural cabinetry, solid hardwood in-frame Shaker kitchens, contemporary Gola handleless kitchens, 18 mm full-MDF illuminated coffee corners, waterproof bathroom vanity suites, bespoke fitted alcove wardrobes, and breakfast pantry cupboards. Supply-only rigid pre-assembled modules ship direct from our workshops in reinforced crates with UK customs clearance included.

## Standard UK Lead Times & Scope
- Quotation turnaround: 24–48 business hours from room measurements or CAD/PDF drawings
- UK stocked coffee corners (selected lines): 2–3 weeks UK kerbside delivery
- Made-to-measure kitchens, wardrobes, vanities & pantries: 4–6 weeks workshop fabrication & UK delivery
- Scope: Supply-only rigid 18 mm BS 6222-2 / MR-MDF / solid timber cabinetry with Blum hardware and 60 mm wall scribing fillets (installed locally by the homeowner's builder or joiner)

## Core UK Hub Pages
- [Home: Cabivella UK](${ORIGIN}/): Overview of UK kitchens, 32 coffee corners, specification matrix and planning guides
- [Flagship Coffee Corners Hub (32 Models)](${ORIGIN}/coffee-corners/): Interactive UK catalogue of 18 mm full-MDF LED coffee stations (90 cm to 200 cm)
- [All Bespoke Cabinetry Collections](${ORIGIN}/collections/): Master directory across six residential room disciplines
- [Materials, Timber & Hardware Standards](${ORIGIN}/materials/): European oak, kiln-dried hardwood, 18 mm MR-MDF, PUR edging & Blum motion specs
- [Our Story & Direct Accountability](${ORIGIN}/our-story/): Craftsmanship workflow, leadership and direct UK specification coordination
- [The Cabivella Joinery Team](${ORIGIN}/our-team/): Studio architects, finance leadership and skilled craftspeople
- [Trade & Architects UK](${ORIGIN}/trade/): Commercial tender pricing, DWG/PDF estimation and trade accounts
- [European Wholesale & Cross-Border Trade](${ORIGIN}/trade/europe/): Multi-unit trade supply across the UK and Europe
- [International & UK Freight Terms](${ORIGIN}/international-delivery/): Crating, Incoterms and site boundary planning
- [Request a UK Quotation](${ORIGIN}/enquire/): Online room-measurement enquiry and Quote List transmission

## Architectural Cabinetry Collections (UK)
- [Modern & In-Frame Shaker Kitchens](${ORIGIN}/collections/kitchens/): Contemporary Gola handleless systems and 22 mm solid hardwood in-frame Shaker suites
- [Wimbledon Village In-Frame Shaker Showcase](${ORIGIN}/collections/kitchens/wimbledon-village-in-frame-shaker/): Period joinery benchmark for London SW19 & Home Counties townhouses
- [Bespoke Fitted Wardrobes & Alcove Storage](${ORIGIN}/collections/fitted-storage/): Chimney-breast alcove cupboards, 60 mm plaster-scribing bedrooms & utility runs
- [Pantry Cupboards & Breakfast Larders](${ORIGIN}/collections/pantry-larder/): Solid oak pocket-door breakfast larders, cold marble shelves & tall larders
- [Waterproof Bathroom Vanity Suites](${ORIGIN}/collections/bathrooms/): Wall-hung and twin ceramic-basin vanities on marine-sealed MR-MDF & oak cores
- [Integrated Coffee Station Joinery](${ORIGIN}/collections/coffee-stations/): Architectural concealed barista cabinets and pocket-door drinks suites
- [Wall Panelling & Replacement Kitchen Doors](${ORIGIN}/collections/kitchen-doors/): CNC-milled Shaker doors and colour-matched slab fronts

## UK Planning, Cost & Installation Guides
- [UK Bespoke Joinery Guides Hub](${ORIGIN}/guides/): Technical planning resources for British properties
- [Bespoke & In-Frame Kitchen Cost Guide UK](${ORIGIN}/guides/bespoke-kitchen-cost-guide-uk/): Indicative GBP (£) ranges (£5,500–£28,000+), timber specs & hardware comparison
- [Bespoke Alcove Cupboards & Fitted Storage Guide](${ORIGIN}/guides/bespoke-alcove-cupboards-fitted-storage-uk/): Victorian/Edwardian chimney depths, measuring steps & damp ventilation gaps
- [Workshop-Direct UK Delivery, Customs & Fitting](${ORIGIN}/guides/direct-workshop-delivery-uk-customs-fitting/): Four-stage UK timeline, first-fix checklist & rigid vs flat-pack specs

## Flagship Coffee Corner Models (32 LED-Lit 18 mm Full-MDF Designs)
${coffeeCornersModels.map((m) => `- [${m.widthCm} cm ${m.name} (${m.color})](${ORIGIN}/coffee-corners/${m.slug}/): ${m.dims}, ${m.subtitle}`).join('\n')}

## Full Corpus & Syndication
- [Complete Model URL Directory](${ORIGIN}/llms-full.txt)
- [XML Sitemap Index](${ORIGIN}/sitemap.xml)
- [JSON Feed 1.1](${ORIGIN}/feed.json)
- [RSS 2.0 Feed](${ORIGIN}/feed.xml)
`;
fs.writeFileSync(path.join(publicDir, 'llms.txt'), llmsRoot, 'utf-8');

// 3. Complete Canonical Corpus (llms-full.txt)
const cabinetryRoutesSet = new Set<string>();
for (const category of Object.values(collectionsData)) {
  cabinetryRoutesSet.add(`/collections/${category.slug}/`);
  for (const modelSlug of category.modelSlugs) {
    const model = modelsData[modelSlug];
    if (model && model.category === category.slug) {
      cabinetryRoutesSet.add(`/collections/${category.slug}/${modelSlug}/`);
    }
  }
}
const cabinetryRoutes = Array.from(cabinetryRoutesSet).sort();
const coffeeCornerRoutes = ['/coffee-corners/', ...coffeeCornersModels.map((m) => `/coffee-corners/${m.slug}/`)];

const llmsFullTxt = `# Cabivella UK: Complete Canonical Product & Guide Corpus
> Strictly English-only (en-GB) architectural cabinetry catalogue for Cabivella UK (${ORIGIN}).

## 1. Core UK Hubs & Guides
${CABIVELLA_PAGES.filter((p) => p.indexDirective === 'index, follow' && !p.route.startsWith('/collections/'))
  .map((p) => `- [${p.h1}](${ORIGIN}${p.route}): ${p.metaDescription}`)
  .join('\n')}

## 2. Flagship LED Home Coffee Corners (${coffeeCornersModels.length} Models)
${coffeeCornersModels.map((m) => `- [${m.widthCm} cm ${m.name} (${m.color})](${ORIGIN}/coffee-corners/${m.slug}/): ${m.dims}; ${m.finish}; ${m.desc}`).join('\n')}

## 3. Architectural Cabinetry Routes (${cabinetryRoutes.length} Canonical URLs)
${cabinetryRoutes
  .map((r) => {
    const parts = r.split('/').filter(Boolean);
    if (parts.length === 2) {
      const cat = collectionsData[parts[1]];
      return `- [${cat ? cat.title : parts[1]}](${ORIGIN}${r}): ${cat ? cat.metaDescription : ''}`;
    }
    const model = modelsData[parts[2]];
    return `- [${model ? model.name : parts[2]}](${ORIGIN}${r}): ${model ? model.metaDescription : ''}`;
  })
  .join('\n')}
`;
fs.writeFileSync(path.join(publicDir, 'llms-full.txt'), llmsFullTxt, 'utf-8');

// 4. Clean Live Search Index (/assets/js/search-index.js)
const searchEntries: Array<{ title: string; url: string; category: string; summary: string }> = [];
const seenSearchUrls = new Set<string>();
function pushSearchEntry(title: string, route: string, category: string, summary: string) {
  const cleanUrl = route.replace(/^\/+/, '');
  if (seenSearchUrls.has(cleanUrl)) return;
  seenSearchUrls.add(cleanUrl);
  searchEntries.push({ title, url: cleanUrl, category, summary });
}

for (const page of CABIVELLA_PAGES) {
  if (page.indexDirective !== 'index, follow') continue;
  pushSearchEntry(page.h1, page.route, page.role === 'article' ? 'UK Guide' : 'Cabivella UK', page.metaDescription);
}
for (const m of coffeeCornersModels) {
  pushSearchEntry(
    `${m.widthCm} cm ${m.name} Coffee Corner (${m.color})`,
    `/coffee-corners/${m.slug}/`,
    'Coffee Corners',
    `${m.dims} · ${m.subtitle}`
  );
}
for (const cat of Object.values(collectionsData)) {
  for (const slug of cat.modelSlugs) {
    const model = modelsData[slug];
    if (model && model.category === cat.slug) {
      pushSearchEntry(model.name, `/collections/${cat.slug}/${slug}/`, cat.title, model.tagline || model.metaDescription);
    }
  }
}

const searchJsDir = path.join(publicDir, 'assets', 'js');
if (!fs.existsSync(searchJsDir)) fs.mkdirSync(searchJsDir, { recursive: true });
fs.writeFileSync(
  path.join(searchJsDir, 'search-index.js'),
  `window.CABIVELLA_SEARCH_INDEX=${JSON.stringify(searchEntries)};\n`,
  'utf-8'
);

// 5. Image Sitemap Generators with Authentic Content-Hash Lastmod (Zero Fake Freshness)
function buildUrlSetWithImagesXml(
  routes: string[],
  imagesByRoute: ImageMap,
  lastmodByRoute: Map<string, string>
): { xml: string; maxLastmod: string | null } {
  if (routes.length === 0) {
    throw new Error('Aborting sitemap generation: empty URL set detected (fail-closed protection).');
  }
  if (routes.length > MAX_SITEMAP_URLS) {
    throw new Error(`Sitemap URL limit exceeded: ${routes.length} > ${MAX_SITEMAP_URLS}`);
  }

  let maxLastmod: string | null = null;
  const entries = routes
    .map((r) => {
      const imgs = imagesByRoute.get(r) || [];
      const lm = lastmodByRoute.get(r);
      if (lm && (!maxLastmod || lm > maxLastmod)) {
        maxLastmod = lm;
      }
      const lmXml = lm ? `\n    <lastmod>${xmlEscape(lm)}</lastmod>` : '';
      const imgXml = imgs
        .map(
          (img) =>
            `\n    <image:image>\n      <image:loc>${xmlEscape(img.loc)}</image:loc>\n      <image:title>${xmlEscape(img.title)}</image:title>\n    </image:image>`
        )
        .join('');
      return `  <url>\n    <loc>${xmlEscape(ORIGIN + r)}</loc>${lmXml}${imgXml}\n  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${entries}\n</urlset>\n`;
  const bytes = Buffer.byteLength(xml, 'utf-8');
  if (bytes > MAX_SITEMAP_BYTES) {
    throw new Error(`Sitemap byte limit exceeded: ${bytes} > ${MAX_SITEMAP_BYTES}`);
  }
  return { xml, maxLastmod };
}

function writeSitemaps(
  coreList: string[],
  cabinetryList: string[],
  coffeeList: string[],
  imagesByRoute: ImageMap,
  lastmodByRoute: Map<string, string>,
  targetDirs: string[]
) {
  const core = buildUrlSetWithImagesXml(coreList, imagesByRoute, lastmodByRoute);
  const cab = buildUrlSetWithImagesXml(cabinetryList, imagesByRoute, lastmodByRoute);
  const coffee = buildUrlSetWithImagesXml(coffeeList, imagesByRoute, lastmodByRoute);

  const indexEntries = [
    { loc: `${ORIGIN}/sitemap-core.xml`, lastmod: core.maxLastmod },
    { loc: `${ORIGIN}/sitemap-cabinetry.xml`, lastmod: cab.maxLastmod },
    { loc: `${ORIGIN}/sitemap-coffee-corners.xml`, lastmod: coffee.maxLastmod }
  ]
    .map(
      (s) =>
        `  <sitemap>\n    <loc>${xmlEscape(s.loc)}</loc>${s.lastmod ? `\n    <lastmod>${xmlEscape(s.lastmod)}</lastmod>` : ''}\n  </sitemap>`
    )
    .join('\n');

  const indexXml = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexEntries}\n</sitemapindex>\n`;

  for (const dir of targetDirs) {
    fs.writeFileSync(path.join(dir, 'sitemap-core.xml'), core.xml, 'utf-8');
    fs.writeFileSync(path.join(dir, 'sitemap-cabinetry.xml'), cab.xml, 'utf-8');
    fs.writeFileSync(path.join(dir, 'sitemap-coffee-corners.xml'), coffee.xml, 'utf-8');
    fs.writeFileSync(path.join(dir, 'sitemap.xml'), indexXml, 'utf-8');
  }
}

const manifest = loadLastmodManifest();

if (isSyncDist && fs.existsSync(distDir)) {
  const allHtmlFiles: string[] = [];
  function walk(dir: string) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (entry.name.endsWith('.html')) {
        allHtmlFiles.push(full);
      }
    }
  }
  walk(distDir);

  const imagesByRoute: ImageMap = new Map();
  const lastmodByRoute = new Map<string, string>();
  const coreSet = new Set<string>();
  const cabSet = new Set<string>();
  const coffeeSet = new Set<string>();

  for (const filePath of allHtmlFiles) {
    const relFile = path.relative(distDir, filePath).split(path.sep).join('/');
    if (relFile === '404.html' || relFile === 'offline.html') continue;

    const html = fs.readFileSync(filePath, 'utf-8');
    const robotsMatch = html.match(/<meta[^>]+name=["']robots["'][^>]+content=["']([^"']+)["']/i);
    if (robotsMatch && robotsMatch[1].toLowerCase().includes('noindex')) continue;

    const route =
      relFile === 'index.html'
        ? '/'
        : relFile.endsWith('/index.html')
          ? `/${relFile.slice(0, -'index.html'.length)}`
          : `/${relFile}`;

    if (route === '/coffee-corners/' || route.startsWith('/coffee-corners/')) {
      coffeeSet.add(route);
    } else if (route === '/collections/' || route.startsWith('/collections/')) {
      cabSet.add(route);
    } else {
      coreSet.add(route);
    }

    const contentHash = computeMeaningfulHtmlHash(html);
    const prev = manifest[route];
    const regRecord = getPageRecord(route);
    if (prev && prev.contentHash === contentHash) {
      lastmodByRoute.set(route, prev.lastmod);
    } else {
      const nextDate = !prev && regRecord ? regRecord.modifiedAt.slice(0, 10) : TODAY_ISO;
      manifest[route] = { contentHash, lastmod: nextDate };
      lastmodByRoute.set(route, nextDate);
    }

    const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const pageTitle = decodeHtmlEntities(titleMatch ? titleMatch[1].trim() : 'Cabivella UK Cabinetry');
    const mainMatch = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
    const bodyRegion = mainMatch ? mainMatch[1] : html;

    const imgRegex = /<img\b([^>]+)>/gi;
    let m: RegExpExecArray | null;
    while ((m = imgRegex.exec(bodyRegion)) !== null) {
      const attrs = m[1];
      const srcMatch = attrs.match(/\bsrc=["']([^"']+)["']/i);
      if (!srcMatch) continue;
      const altMatch = attrs.match(/\balt=["']([^"']*)["']/i);
      const wMatch = attrs.match(/\bwidth=["']?(\d+)["']?/i);
      const hMatch = attrs.match(/\bheight=["']?(\d+)["']?/i);
      const width = wMatch ? Number(wMatch[1]) : 0;
      const height = hMatch ? Number(hMatch[1]) : 0;
      if (width > 0 && height > 0 && width <= 96 && height <= 96) continue;
      const altText = decodeHtmlEntities((altMatch ? altMatch[1] : '').trim());
      addImageToRoute(imagesByRoute, route, srcMatch[1], altText || pageTitle, distDir);
    }
  }

  saveLastmodManifest(manifest);

  const coreList = Array.from(coreSet).sort();
  const cabList = Array.from(cabSet).sort();
  const coffeeList = Array.from(coffeeSet).sort();
  writeSitemaps(coreList, cabList, coffeeList, imagesByRoute, lastmodByRoute, [publicDir, distDir]);

  let totalImages = 0;
  for (const imgs of imagesByRoute.values()) totalImages += imgs.length;
  console.log(
    `✅ Synced dist sitemaps with content-hash lastmod: ${coreList.length} core + ${cabList.length} cabinetry + ${coffeeList.length} coffee-corners = ${coreList.length + cabList.length + coffeeList.length} indexable URLs (${totalImages} verified image entries).`
  );
} else {
  const imagesByRoute: ImageMap = new Map();
  const lastmodByRoute = new Map<string, string>();
  const staticCoreRoutes = Array.from(
    new Set(
      CABIVELLA_PAGES.filter(
        (p) => p.indexDirective === 'index, follow' && !p.route.startsWith('/collections/') && !p.route.startsWith('/coffee-corners/')
      ).map((p) => p.route)
    )
  ).sort();

  for (const route of [...staticCoreRoutes, ...cabinetryRoutes, ...coffeeCornerRoutes]) {
    const manifestEntry = manifest[route];
    const regRecord = getPageRecord(route);
    if (manifestEntry?.lastmod) {
      lastmodByRoute.set(route, manifestEntry.lastmod);
    } else if (regRecord?.modifiedAt) {
      lastmodByRoute.set(route, regRecord.modifiedAt.slice(0, 10));
    }
  }

  for (const p of CABIVELLA_PAGES) {
    if (p.image) addImageToRoute(imagesByRoute, p.route, p.image, p.h1, publicDir);
  }
  for (const m of coffeeCornersModels) {
    const r = `/coffee-corners/${m.slug}/`;
    for (const img of m.images) {
      addImageToRoute(imagesByRoute, r, img.src, img.alt || m.name, publicDir);
    }
    addImageToRoute(imagesByRoute, '/coffee-corners/', m.primaryImage, m.name, publicDir);
  }
  for (const cat of Object.values(collectionsData)) {
    addImageToRoute(imagesByRoute, `/collections/${cat.slug}/`, cat.image, cat.title, publicDir);
    for (const slug of cat.modelSlugs) {
      const model = modelsData[slug];
      if (model && model.category === cat.slug) {
        for (const img of model.gallery || []) {
          addImageToRoute(imagesByRoute, `/collections/${cat.slug}/${slug}/`, img, model.name, publicDir);
        }
      }
    }
  }

  writeSitemaps(staticCoreRoutes, cabinetryRoutes, coffeeCornerRoutes, imagesByRoute, lastmodByRoute, [publicDir]);
  console.log(
    `✅ Generated English-only UK feeds, search-index (${searchEntries.length} entries), clean /llms.txt (${Buffer.byteLength(llmsRoot, 'utf-8')}B), /llms-full.txt, and sitemaps (${staticCoreRoutes.length + cabinetryRoutes.length + coffeeCornerRoutes.length} pre-build URLs).`
  );
}
