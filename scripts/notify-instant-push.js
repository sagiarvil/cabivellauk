/**
 * IndexNow Canonical URL Notification Script (SEO_AEO_GEO K09 Compliant)
 * Reads active canonical URLs from built XML sitemaps, deduplicates, enforces
 * <= 10,000 URLs/POST, retries 429 with backoff, and reports 200/202 vs 403/422.
 */
import fs from 'node:fs';
import path from 'node:path';
import https from 'node:https';
import { fileURLToPath } from 'node:url';

const CONFIG = {
  host: 'cabivella.co.uk',
  indexNowKey: '9d980417475ac56c8ad72ef2c743e1e5',
  indexNowEndpoint: 'https://api.indexnow.org/indexnow',
  maxUrlsPerBatch: 10000
};

function readUrlsFromSitemaps(distDir) {
  const sitemapFiles = ['sitemap-core.xml', 'sitemap-cabinetry.xml', 'sitemap-coffee-corners.xml']
    .map((f) => path.join(distDir, f))
    .filter((p) => fs.existsSync(p));

  const urls = new Set();
  for (const file of sitemapFiles) {
    const xml = fs.readFileSync(file, 'utf-8');
    for (const match of xml.matchAll(/<loc>(https:\/\/cabivella\.co\.uk[^<]+)<\/loc>/g)) {
      urls.add(match[1].trim());
    }
  }
  return Array.from(urls);
}

function postJson(endpoint, bodyObj) {
  const payload = JSON.stringify(bodyObj);
  const u = new URL(endpoint);
  return new Promise((resolve) => {
    const req = https.request(
      {
        hostname: u.hostname,
        path: u.pathname,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Content-Length': Buffer.byteLength(payload)
        },
        timeout: 8000
      },
      (res) => {
        const chunks = [];
        res.on('data', (d) => chunks.push(d));
        res.on('end', () => {
          resolve({
            statusCode: res.statusCode || 0,
            body: Buffer.concat(chunks).toString('utf-8').slice(0, 400)
          });
        });
      }
    );
    req.on('error', (err) => resolve({ statusCode: 0, body: err.message }));
    req.on('timeout', () => {
      req.destroy();
      resolve({ statusCode: 0, body: 'Request timeout' });
    });
    req.write(payload);
    req.end();
  });
}

async function submitBatchWithRetry(urls, maxAttempts = 3) {
  const bodyObj = {
    host: CONFIG.host,
    key: CONFIG.indexNowKey,
    keyLocation: `https://${CONFIG.host}/${CONFIG.indexNowKey}.txt`,
    urlList: urls
  };

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const res = await postJson(CONFIG.indexNowEndpoint, bodyObj);
    if (res.statusCode === 200 || res.statusCode === 202) {
      return { ok: true, statusCode: res.statusCode, attempts: attempt, body: res.body };
    }
    if (res.statusCode === 403 || res.statusCode === 422) {
      return {
        ok: false,
        statusCode: res.statusCode,
        attempts: attempt,
        error: `Configuration/ownership rejection (HTTP ${res.statusCode}): ${res.body}`
      };
    }
    if (res.statusCode === 429 || res.statusCode === 0 || res.statusCode >= 500) {
      if (attempt < maxAttempts) {
        const delayMs = 1000 * Math.pow(2, attempt - 1);
        await new Promise((r) => setTimeout(r, delayMs));
        continue;
      }
    }
    return { ok: false, statusCode: res.statusCode, attempts: attempt, error: res.body };
  }
  return { ok: false, statusCode: 0, attempts: maxAttempts, error: 'Exhausted retries' };
}

export async function executeIndexNowPush(urls, { dryRun = false } = {}) {
  const cleanUrls = Array.from(
    new Set(
      urls
        .map((u) => u.trim())
        .filter((u) => u.startsWith(`https://${CONFIG.host}/`) && !u.endsWith('/llms.txt'))
    )
  );

  if (cleanUrls.length === 0) {
    throw new Error('No valid canonical URLs provided for IndexNow submission.');
  }

  const keyFile = path.resolve(process.cwd(), 'public', `${CONFIG.indexNowKey}.txt`);
  if (!fs.existsSync(keyFile) || fs.readFileSync(keyFile, 'utf-8').trim() !== CONFIG.indexNowKey) {
    throw new Error(`Missing or mismatched IndexNow verification key file: ${keyFile}`);
  }

  if (dryRun) {
    return {
      dryRun: true,
      host: CONFIG.host,
      keyLocation: `https://${CONFIG.host}/${CONFIG.indexNowKey}.txt`,
      totalUrls: cleanUrls.length,
      batches: Math.ceil(cleanUrls.length / CONFIG.maxUrlsPerBatch),
      sampleUrls: cleanUrls.slice(0, 5)
    };
  }

  const results = [];
  for (let i = 0; i < cleanUrls.length; i += CONFIG.maxUrlsPerBatch) {
    const batch = cleanUrls.slice(i, i + CONFIG.maxUrlsPerBatch);
    const result = await submitBatchWithRetry(batch);
    results.push({ batchSize: batch.length, ...result });
    if (!result.ok) {
      throw new Error(`IndexNow submission failed: ${JSON.stringify(result)}`);
    }
  }
  return { dryRun: false, totalUrls: cleanUrls.length, results };
}

const currentFilePath = fileURLToPath(import.meta.url);
if (process.argv[1] === currentFilePath) {
  const dryRun = process.argv.includes('--dry-run');
  const distDir = path.resolve(process.cwd(), 'dist');
  const publicDir = path.resolve(process.cwd(), 'public');
  const sourceDir = fs.existsSync(path.join(distDir, 'sitemap-core.xml')) ? distDir : publicDir;
  const urls = readUrlsFromSitemaps(sourceDir);

  executeIndexNowPush(urls, { dryRun })
    .then((summary) => {
      console.log(JSON.stringify(summary, null, 2));
    })
    .catch((err) => {
      console.error('❌', err.message);
      process.exit(1);
    });
}
