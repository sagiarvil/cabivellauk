import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DIST_DIR = path.resolve(__dirname, '../dist');

// Read all actual static html files in dist
function getAllHtmlRoutes(dir, base = '') {
  let routes = [];
  if (!fs.existsSync(dir)) return routes;
  const files = fs.readdirSync(dir);
  for (const f of files) {
    const full = path.join(dir, f);
    const rel = path.join(base, f);
    if (fs.statSync(full).isDirectory()) {
      routes = routes.concat(getAllHtmlRoutes(full, rel));
    } else if (f === 'index.html') {
      const route = '/' + base.replace(/\\/g, '/');
      routes.push(route.endsWith('/') ? route : route + '/');
    }
  }
  return routes;
}

const routes = getAllHtmlRoutes(DIST_DIR).filter(r => r !== '/');
routes.unshift('/');

console.log(`[SEO-AUDIT] Commencing verification of ${routes.length} static routes...`);

let mainRoutesFailed = false;
const indexableTitles = new Map();
const indexableDescriptions = new Map();

for (const route of routes) {
  const filePath = route === '/' 
    ? path.join(DIST_DIR, 'index.html') 
    : path.join(DIST_DIR, route.replace(/^\//, ''), 'index.html');

  if (!fs.existsSync(filePath)) {
    console.error(`❌ Missing static HTML for route: ${route}`);
    mainRoutesFailed = true;
    continue;
  }

  const html = fs.readFileSync(filePath, 'utf-8');

  const h1Matches = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi);
  if (!h1Matches || h1Matches.length === 0) {
    console.error(`❌ Route ${route} is missing an <h1> tag.`);
    mainRoutesFailed = true;
  } else if (h1Matches.length > 1) {
    console.error(`❌ Route ${route} has ${h1Matches.length} <h1> tags (must be 1).`);
    mainRoutesFailed = true;
  }

  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const titleText = titleMatch ? titleMatch[1].trim() : '';
  if (!titleText) {
    console.error(`❌ Route ${route} has an empty or missing <title>.`);
    mainRoutesFailed = true;
  }

  const descMatch = html.match(/<meta[^>]+name=["']description["'][^>]*content=["']([^"']*)["']/i) || html.match(/<meta[^>]+content=["']([^"']*)["'][^>]*name=["']description["']/i);
  const descText = descMatch ? descMatch[1].trim() : '';

  const canonicalMatch = html.match(/<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']+)["'][^>]*>/i) || html.match(/<link[^>]+href=["']([^"']+)["'][^>]*rel=["']canonical["'][^>]*>/i);
  if (!canonicalMatch) {
    console.error(`❌ Route ${route} is missing a canonical link.`);
    mainRoutesFailed = true;
  } else if (canonicalMatch[1] !== `https://cabivella.co.uk${route}` && !route.startsWith('/404')) {
    console.error(`❌ Route ${route} canonical mismatch: ${canonicalMatch[1]}`);
    mainRoutesFailed = true;
  }

  const isNoindex = /<meta[^>]+name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html);
  if (!isNoindex) {
    if (titleText) {
      if (indexableTitles.has(titleText)) {
        console.error(`❌ Duplicate title across indexable routes: "${titleText}" (${indexableTitles.get(titleText)} vs ${route})`);
        mainRoutesFailed = true;
      } else {
        indexableTitles.set(titleText, route);
      }
    }
    if (!descText) {
      console.error(`❌ Indexable route ${route} missing meta description.`);
      mainRoutesFailed = true;
    } else if (indexableDescriptions.has(descText)) {
      console.error(`❌ Duplicate description across indexable routes: (${indexableDescriptions.get(descText)} vs ${route})`);
      mainRoutesFailed = true;
    } else {
      indexableDescriptions.set(descText, route);
    }
  }
}

if (mainRoutesFailed) {
  console.error('🚨 SEO AUDIT FAILED for main website routes.');
  process.exit(1);
} else {
  console.log(`✅ SEO AUDIT PASSED: Core routes validated successfully.`);
  process.exit(0);
}
