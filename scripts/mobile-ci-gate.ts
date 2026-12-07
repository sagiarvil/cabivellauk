import * as fs from 'fs';
import * as path from 'path';
import { CABIVELLA_PAGES } from '../src/seo/registry';
import { buildCompleteJsonLdGraph } from '../src/seo/schema-builder';

const ROOT_DIR = process.cwd();
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

console.log('📱 [REAL-SEO-2026 UK] Executing Mobile & JSON-LD Payload Gates...\n');

let failed = false;
function assertGate(gateId: string, description: string, condition: boolean, details?: string) {
  if (condition) {
    console.log(`  ✅ [${gateId}] PASS: ${description}`);
  } else {
    console.error(`  ❌ [${gateId}] FAIL: ${description}${details ? ` -> ${details}` : ''}`);
    failed = true;
  }
}

const viewportOk = CABIVELLA_PAGES.every((p) => p.mobile.viewport.includes('width=device-width') && !p.mobile.viewport.includes('user-scalable=no'));
assertGate('MG0', 'Responsive viewport without user-scalable=no across all records', viewportOk);

const touchTargetsOk = CABIVELLA_PAGES.every((p) => p.mobile.touchTargetsValidated);
assertGate('MG2', 'Mobile tap target hygiene validated', touchTargetsOk);

const pwaOk = ['site.webmanifest', 'sw.js', 'offline.html'].every((f) => fs.existsSync(path.join(PUBLIC_DIR, f)));
assertGate('MG5', 'PWA resilience files exist (site.webmanifest, sw.js, offline.html)', pwaOk);

const cwvBudgetsOk = CABIVELLA_PAGES.every((p) => {
  const b = p.mobileCwvBudget;
  return b.lcpMs <= 2000 && b.inpMs <= 150 && b.cls <= 0.05 && b.ttfbMs <= 300 && b.htmlKb <= 60;
});
assertGate('MG7', 'CWV targets within budget (LCP<=2s, INP<=150ms, CLS<=0.05)', cwvBudgetsOk);

const speakableOk = CABIVELLA_PAGES.every((p) => p.mobile.speakableSelectors.length > 0);
assertGate('MG10', 'SpeakableSpecification selectors mapped on all records', speakableOk);

let ampDetected = false;
function checkNoAmp(dir: string) {
  for (const item of fs.readdirSync(dir)) {
    const full = path.join(dir, item);
    if (fs.statSync(full).isDirectory()) {
      checkNoAmp(full);
    } else if (full.endsWith('.astro') || full.endsWith('.html')) {
      const code = fs.readFileSync(full, 'utf-8');
      if (code.includes('amp-boilerplate') || code.includes('cdn.ampproject.org')) {
        ampDetected = true;
      }
    }
  }
}
checkNoAmp(path.join(ROOT_DIR, 'src'));
assertGate('MG13', 'Zero AMP markup or scripts in src/', !ampDetected);

const mobileRwdOk = !fs.existsSync(path.join(PUBLIC_DIR, 'm')) && !fs.existsSync(path.join(PUBLIC_DIR, 'sitemap-mobile.xml'));
assertGate('MG17', 'Single responsive web design architecture verified', mobileRwdOk);

let jsonLdWithinBudget = true;
let maxJsonLdBytes = 0;
for (const p of CABIVELLA_PAGES) {
  const bytes = Buffer.byteLength(buildCompleteJsonLdGraph(p, 'cabivella.co.uk'), 'utf-8');
  if (bytes > maxJsonLdBytes) maxJsonLdBytes = bytes;
  if (bytes > 12000) jsonLdWithinBudget = false;
}
assertGate('MG21', `Consolidated @graph JSON-LD max size ${maxJsonLdBytes}B (< 12KB)`, jsonLdWithinBudget);

const heroAnswersOk = CABIVELLA_PAGES.every((p) => {
  const words = p.heroAnswerEngine.trim().split(/\s+/).length;
  return words >= 25 && words <= 110;
});
assertGate('MG23', 'Visible executive summary concise & factual (25–110 words)', heroAnswersOk);

console.log('\n-----------------------------------------------------------');
if (failed) {
  console.error('🚫 Mobile & JSON-LD Gates FAILED.');
  process.exit(1);
} else {
  console.log('✅ ALL MOBILE & JSON-LD GATES PASSED (0 ERRORS).\n');
  process.exit(0);
}
