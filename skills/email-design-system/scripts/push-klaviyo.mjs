#!/usr/bin/env node
/**
 * push-klaviyo.mjs
 * Klaviyo REST API push tool supporting both:
 *   1. Native Drag-and-Drop (PREFERRED — opens directly in Klaviyo's Visual Drag-and-Drop Editor):
 *      - --mode native-template  (POST /api/templates/ with editor_type: "SYSTEM_DRAGGABLE" + JSON definition)
 *      - --mode native-section   (POST /api/template-universal-content/ with content_type: "section" JSON definition)
 *      - --upload-image <file>   (POST /api/image-upload/ -> returns { asset_id, image_url } for native image blocks)
 *   2. Legacy / Hybrid HTML:
 *      - --mode hybrid           (POST /api/templates/ with editor_type: "USER_DRAGGABLE")
 *      - --mode universal        (POST /api/template-universal-content/ with type: "html" + display_options)
 *
 * Requires KLAVIYO_API_KEY env var (Private API Key starting with pk_..., Templates + Images Full Access)
 * unless --dry-run is passed.
 * Default API revision: 2026-10-15 (overrideable via KLAVIYO_API_REVISION).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { auditEmailHtml, formatMarkdown } from './qa-audit.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_DIR = path.resolve(__dirname, '..');
const MANIFEST_PATH = path.join(SKILL_DIR, 'blocks/manifest.json');

const API_BASE = 'https://a.klaviyo.com/api';
const REVISION = process.env.KLAVIYO_API_REVISION || '2026-10-15';
const MAX_RETRIES = 4;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function loadManifestNameMap() {
  const map = new Map();
  try {
    const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
    for (const b of manifest.blocks || []) {
      if (b.id && b.klaviyo_name) map.set(b.id, b.klaviyo_name);
    }
  } catch {
    // Manifest lookup is optional; fall back to "EDS | <basename>"
  }
  return map;
}

function formatBlockName(base, manifestNames, prefix) {
  const raw = manifestNames.get(base) || `EDS | ${base}`;
  if (!prefix) return raw;
  const cleanPrefix = prefix.endsWith(' ') ? prefix : `${prefix} `;
  return raw.replace(/^EDS\s*\|\s*/, cleanPrefix);
}

function parseArgs(argv) {
  const args = { positional: [] };
  const valueFlags = new Set(['mode', 'name', 'prefix', 'upload-image', 'save-html', 'qa-mode']);
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const k = a.slice(2);
      const next = argv[i + 1];
      if (!valueFlags.has(k) || next === undefined || next.startsWith('--')) args[k] = true;
      else { args[k] = next; i++; }
    } else {
      args.positional.push(a);
    }
  }
  return args;
}

function assertPrivateApiKey(apiKey, dryRun) {
  if (dryRun) return;
  if (!apiKey) {
    console.error('Missing KLAVIYO_API_KEY environment variable. Set KLAVIYO_API_KEY (pk_...) or pass --dry-run.');
    process.exit(1);
  }
  if (!apiKey.startsWith('pk_')) {
    console.error(
      `Invalid KLAVIYO_API_KEY ("${apiKey.slice(0, 8)}..."). That looks like a 6-char Public Site ID, not a Private API Key. ` +
      'Create a Private API Key (starts with pk_...) with Templates + Images Full Access in Klaviyo -> Settings -> API Keys.'
    );
    process.exit(1);
  }
}

async function klaviyoPost(endpoint, payload, apiKey, dryRun) {
  if (dryRun) {
    console.log(`[DRY RUN] POST ${API_BASE}${endpoint} (revision: ${REVISION})`);
    console.log(JSON.stringify(payload, null, 2).slice(0, 600) + '\n...');
    return { dryRun: true };
  }

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    const resp = await fetch(`${API_BASE}${endpoint}`, {
      method: 'POST',
      headers: {
        Authorization: `Klaviyo-API-Key ${apiKey}`,
        revision: REVISION,
        'Content-Type': 'application/vnd.api+json',
        Accept: 'application/vnd.api+json'
      },
      body: JSON.stringify(payload)
    });

    if (resp.status === 429 && attempt < MAX_RETRIES) {
      const retryAfterHeader = resp.headers.get('retry-after');
      const retryAfterSec = retryAfterHeader ? Number(retryAfterHeader) : NaN;
      const delayMs = Number.isFinite(retryAfterSec) && retryAfterSec > 0
        ? retryAfterSec * 1000
        : Math.min(16000, 1000 * Math.pow(2, attempt) + Math.floor(Math.random() * 250));
      console.warn(`! Rate limited (429) on ${endpoint} — retrying in ${(delayMs / 1000).toFixed(1)}s (attempt ${attempt + 1}/${MAX_RETRIES})...`);
      await sleep(delayMs);
      continue;
    }

    const text = await resp.text();
    if (!resp.ok) {
      throw new Error(`Klaviyo API ${resp.status}: ${text}`);
    }
    return JSON.parse(text);
  }

  throw new Error(`Klaviyo API 429: exceeded ${MAX_RETRIES} retries on ${endpoint}`);
}

async function klaviyoUploadImage(filePath, imageName, apiKey, dryRun) {
  const resolved = path.resolve(filePath);
  const name = imageName || path.basename(resolved, path.extname(resolved));
  if (dryRun) {
    console.log(`[DRY RUN] POST ${API_BASE}/image-upload/ (revision: ${REVISION}) file=${resolved} name=${name}`);
    return { dryRun: true, asset_id: 'DRY_RUN_ASSET_ID', image_url: 'https://cdn.klaviyomail.com/dry-run.png' };
  }

  const bytes = fs.readFileSync(resolved);
  const ext = path.extname(resolved).toLowerCase();
  const mime = ext === '.jpg' || ext === '.jpeg' ? 'image/jpeg'
    : ext === '.gif' ? 'image/gif'
    : ext === '.webp' ? 'image/webp'
    : 'image/png';

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    const form = new FormData();
    form.append('file', new Blob([bytes], { type: mime }), path.basename(resolved));
    form.append('name', name);
    form.append('hidden', 'false');

    const resp = await fetch(`${API_BASE}/image-upload/`, {
      method: 'POST',
      headers: {
        Authorization: `Klaviyo-API-Key ${apiKey}`,
        revision: REVISION,
        Accept: 'application/vnd.api+json'
      },
      body: form
    });

    if (resp.status === 429 && attempt < MAX_RETRIES) {
      const retryAfterSec = Number(resp.headers.get('retry-after') || 2);
      await sleep(retryAfterSec * 1000);
      continue;
    }
    const text = await resp.text();
    if (!resp.ok) throw new Error(`Klaviyo Image Upload ${resp.status}: ${text}`);
    const j = JSON.parse(text);
    return {
      asset_id: String(j.data?.id || ''),
      image_url: j.data?.attributes?.image_url || ''
    };
  }
  throw new Error('Klaviyo Image Upload 429: exceeded retries');
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const target = args.positional[0];
  const mode = args.mode || 'hybrid';
  const dryRun = Boolean(args['dry-run']);
  const apiKey = process.env.KLAVIYO_API_KEY;

  if (args['upload-image']) {
    assertPrivateApiKey(apiKey, dryRun);
    const res = await klaviyoUploadImage(args['upload-image'], args.name, apiKey, dryRun);
    console.log(JSON.stringify(res, null, 2));
    return;
  }

  if (!target) {
    console.error(
      'Usage:\n' +
      '  node push-klaviyo.mjs <template.json> --mode native-template [--name "Template Name"] [--save-html out.html] [--dry-run]\n' +
      '  node push-klaviyo.mjs <section.json-or-dir> --mode native-section [--prefix "Brand | "] [--dry-run]\n' +
      '  node push-klaviyo.mjs --upload-image <file.png> [--name "logo"] [--dry-run]\n' +
      '  node push-klaviyo.mjs <email.html> --mode hybrid [--name "Template Name"] [--qa-mode production|eds] [--force] [--dry-run]\n' +
      '  node push-klaviyo.mjs <block.html-or-dir> --mode universal [--prefix "Brand | "] [--dry-run]'
    );
    process.exit(1);
  }
  assertPrivateApiKey(apiKey, dryRun);

  const resolved = path.resolve(target);
  const stat = fs.statSync(resolved);

  if (mode === 'native-template') {
    if (!stat.isFile()) throw new Error('In --mode native-template, provide a single JSON definition file.');
    const raw = JSON.parse(fs.readFileSync(resolved, 'utf8'));
    const definition = raw.definition || raw;
    const name = args.name || raw.name || `EDS | ${path.basename(resolved, '.json')}`;
    const payload = {
      data: {
        type: 'template',
        attributes: {
          name,
          editor_type: 'SYSTEM_DRAGGABLE',
          definition
        }
      }
    };
    const res = await klaviyoPost('/templates/', payload, apiKey, dryRun);
    if (!dryRun && args['save-html'] && res.data?.attributes?.html) {
      fs.mkdirSync(path.dirname(path.resolve(args['save-html'])), { recursive: true });
      fs.writeFileSync(path.resolve(args['save-html']), res.data.attributes.html);
    }
    console.log(
      dryRun
        ? `✓ Dry run complete for Native Drag-and-Drop template "${name}" (SYSTEM_DRAGGABLE)`
        : `✓ Created Klaviyo Native Drag-and-Drop template "${name}" (id: ${res.data?.id}, editor_type: ${res.data?.attributes?.editor_type})`
    );
  } else if (mode === 'native-section') {
    const manifestNames = loadManifestNameMap();
    const files = stat.isDirectory()
      ? fs.readdirSync(resolved).filter((f) => f.endsWith('.json')).sort().map((f) => path.join(resolved, f))
      : [resolved];

    for (let idx = 0; idx < files.length; idx++) {
      const f = files[idx];
      const raw = JSON.parse(fs.readFileSync(f, 'utf8'));
      const definition = raw.definition || raw;
      const base = path.basename(f, '.json');
      const name = (files.length === 1 && args.name)
        ? args.name
        : (raw.name || formatBlockName(base, manifestNames, args.prefix));
      const payload = {
        data: {
          type: 'template-universal-content',
          attributes: { name, definition }
        }
      };
      const res = await klaviyoPost('/template-universal-content/', payload, apiKey, dryRun);
      console.log(
        dryRun
          ? `✓ Dry run complete for Native Section Universal Content "${name}"`
          : `✓ Created Klaviyo Native Section Universal Content "${name}" (id: ${res.data?.id})`
      );
      if (!dryRun && idx < files.length - 1) await sleep(180);
    }
  } else if (mode === 'hybrid') {
    if (!stat.isFile()) throw new Error('In --mode hybrid, provide a single compiled .html template file.');
    const html = fs.readFileSync(resolved, 'utf8');
    const qaMode = args['qa-mode'] === 'eds' ? 'eds' : 'production';
    const qa = auditEmailHtml(html, { label: resolved, mode: qaMode, includeManual: true });
    console.log(formatMarkdown(qa));
    if (!qa.ok && !args.force) {
      throw new Error(`QA audit found ${qa.stats.blockers} blocker(s) (${qa.stats.kb} KB). Fix them or re-run with --force.`);
    }
    const name = args.name || `EDS | ${path.basename(resolved, '.html')}`;
    const payload = {
      data: {
        type: 'template',
        attributes: {
          name,
          editor_type: 'USER_DRAGGABLE',
          html
        }
      }
    };
    const res = await klaviyoPost('/templates/', payload, apiKey, dryRun);
    console.log(dryRun ? `✓ Dry run complete for Hybrid template "${name}"` : `✓ Created Klaviyo Hybrid template "${name}" (id: ${res.data?.id})`);
  } else if (mode === 'universal') {
    const manifestNames = loadManifestNameMap();
    const files = stat.isDirectory()
      ? fs.readdirSync(resolved).filter((f) => f.endsWith('.html')).sort().map((f) => path.join(resolved, f))
      : [resolved];

    for (let idx = 0; idx < files.length; idx++) {
      const f = files[idx];
      const html = fs.readFileSync(f, 'utf8');
      const base = path.basename(f, '.html');
      const name = (files.length === 1 && args.name)
        ? args.name
        : formatBlockName(base, manifestNames, args.prefix);
      const payload = {
        data: {
          type: 'template-universal-content',
          attributes: {
            name,
            definition: {
              content_type: 'block',
              type: 'html',
              data: {
                content: html,
                display_options: { show_on: 'all' }
              }
            }
          }
        }
      };
      const res = await klaviyoPost('/template-universal-content/', payload, apiKey, dryRun);
      console.log(dryRun ? `✓ Dry run complete for Universal Content "${name}"` : `✓ Created Klaviyo Universal Content "${name}" (id: ${res.data?.id})`);
      if (!dryRun && idx < files.length - 1) {
        await sleep(180);
      }
    }
  } else {
    throw new Error(`Unsupported mode "${mode}". Use --mode native-template, native-section, hybrid, or universal.`);
  }
}

main().catch((err) => {
  console.error('✗', err.message);
  process.exit(1);
});
