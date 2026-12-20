#!/usr/bin/env node
/**
 * build-email.mjs
 * Compiles any list of modular EDS blocks (--blocks HDR-01,HERO-01,... or --config email.json)
 * + tokens JSON (--tokens tokens.json) into:
 *   1. Production Klaviyo Hybrid (USER_DRAGGABLE) HTML
 *   2. Optional local preview HTML (--preview)
 *   3. Optional standalone 1:1 Universal Content block files (--universal-dir)
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_DIR = path.resolve(__dirname, '..');
const BLOCKS_DIR = path.join(SKILL_DIR, 'blocks');
const DEFAULT_TOKENS_PATH = path.join(SKILL_DIR, 'tokens/default-tokens.json');

export const DEFAULT_ASSET_PREFIX = 'https://heywillevans.github.io/email-design-system/assets/placeholders/';

export function deepMerge(base, override) {
  if (!override || typeof override !== 'object') return base;
  const out = Array.isArray(base) ? [...base] : { ...base };
  for (const [k, v] of Object.entries(override)) {
    if (v && typeof v === 'object' && !Array.isArray(v) && base && typeof base[k] === 'object' && !Array.isArray(base[k])) {
      out[k] = deepMerge(base[k], v);
    } else {
      out[k] = v;
    }
  }
  return out;
}

export function getByPath(obj, dotted) {
  return dotted.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
}

export function resolveInputPath(inputPath) {
  const direct = path.resolve(inputPath);
  if (fs.existsSync(direct)) return direct;
  const inSkill = path.join(SKILL_DIR, inputPath);
  if (fs.existsSync(inSkill)) return inSkill;
  return direct;
}

export function resolveConditionals(html, tokens, slotValues = {}) {
  const innerPattern = /\{\{#if\s+([a-zA-Z0-9_.]+)\}\}((?:(?!\{\{#if\b)[\s\S])*?)\{\{\/if\}\}/g;
  let out = html;
  let guard = 0;
  while (innerPattern.test(out) && guard++ < 25) {
    innerPattern.lastIndex = 0;
    out = out.replace(innerPattern, (_, expr, body) => {
      let val;
      if (expr.startsWith('tokens.')) {
        val = getByPath(tokens, expr.slice(7));
      } else if (Object.prototype.hasOwnProperty.call(slotValues, expr)) {
        val = slotValues[expr];
      } else {
        val = getByPath(tokens, expr);
      }
      const truthy = Array.isArray(val) ? val.length > 0 : Boolean(val !== undefined && val !== null && String(val).trim() !== '');
      const elseIdx = body.indexOf('{{else}}');
      if (elseIdx !== -1) {
        return truthy ? body.slice(0, elseIdx) : body.slice(elseIdx + 8);
      }
      return truthy ? body : '';
    });
  }
  return out;
}

export function renderTemplate(html, tokens, slotValues = {}, options = {}) {
  const { previewMode = false } = options;
  let assetPrefix = options.assetPrefix !== undefined
    ? String(options.assetPrefix)
    : (previewMode ? '' : DEFAULT_ASSET_PREFIX);

  if (assetPrefix && !assetPrefix.endsWith('/')) {
    assetPrefix += '/';
  }

  let out = resolveConditionals(html, tokens, slotValues);

  out = out.replace(/\{\{([a-zA-Z0-9_]+)\}\}/g, (match, key) => {
    if (Object.prototype.hasOwnProperty.call(slotValues, key)) {
      return String(slotValues[key]);
    }
    return match;
  });

  out = out.replace(/\{\{tokens\.([a-zA-Z0-9_.]+)\}\}/g, (match, dotted) => {
    const val = getByPath(tokens, dotted);
    return val !== undefined ? String(val) : match;
  });

  out = out.replace(/\|\s*default\s*:\s*tokens\.([a-zA-Z0-9_.]+)/g, (match, dotted) => {
    const val = getByPath(tokens, dotted);
    return val !== undefined ? `|default:'${val}'` : match;
  });

  if (assetPrefix) {
    out = out.replace(/\.\/assets\/placeholders\//g, assetPrefix);
  }

  if (previewMode) {
    out = out
      // Strip Django loop & conditional comments and raw tags so a single clean iteration renders
      .replace(/<!--\s*\{%\s*(?:for|endfor|if|elif|else|endif|with|endwith)\b[^%]*%\}\s*-->/gi, '')
      .replace(/\{%\s*(?:for|endfor|if|elif|else|endif|with|endwith)\b[^%]*%\}/gi, '')
      // Resolve Klaviyo variables with |default:'...' or |default:"..." (including chained filters)
      .replace(/\{\{\s*[^}]*?\|\s*default\s*:\s*'([^']*)'[^}]*\}\}/g, '$1')
      .replace(/\{\{\s*[^}]*?\|\s*default\s*:\s*"([^"]*)"[^}]*\}\}/g, '$1')
      // Resolve Klaviyo functional tags
      .replace(/\{%\s*coupon_code\s+['"]([^'"]+)['"]\s*%\}/gi, '$1')
      .replace(/\{%\s*unsubscribe\s+['"]([^'"]+)['"]\s*%\}/gi, '$1')
      .replace(/\{%\s*unsubscribe\s*%\}/gi, 'Unsubscribe')
      .replace(/\{%\s*unsubscribe_link\s*%\}/gi, '#unsubscribe')
      .replace(/\{%\s*manage_preferences\s+['"]([^'"]+)['"]\s*%\}/gi, '$1')
      .replace(/\{%\s*manage_preferences\s*%\}/gi, 'Manage Preferences')
      .replace(/\{%\s*manage_preferences_link\s*%\}/gi, '#preferences')
      .replace(/\{%\s*web_view_link\s*%\}/gi, '#web-view')
      .replace(/\{%\s*update_property_link\s+['"][^'"]+['"]\s+['"][^'"]+['"]\s+['"]([^'"]+)['"]\s*%\}/gi, '$1')
      .replace(/\{%\s*now\s+['"]Y['"]\s*%\}/gi, String(new Date().getFullYear()))
      // Resolve common organization & profile fields
      .replace(/\{\{\s*organization\.name\s*\}\}/g, tokens.brand?.name || 'YOUR BRAND')
      .replace(/\{\{\s*organization\.full_address\s*\}\}/g, '415 Howard St, Suite 200, San Francisco, CA 94105')
      .replace(/\{\{\s*organization\.url\s*\}\}/g, tokens.brand?.url || 'https://yourstore.example')
      .replace(/\{\{\s*organization\.email\s*\}\}/g, tokens.brand?.support_email || 'hello@yourstore.example')
      .replace(/\{\{\s*organization\.[a-zA-Z0-9_]+\s*\}\}/g, tokens.brand?.name || 'YOUR BRAND')
      .replace(/\{\{\s*first_name\s*\}\}/g, 'Alex')
      .replace(/\{\{\s*current_year\s*\}\}/g, String(new Date().getFullYear()));
  }

  return out;
}

export function loadManifest() {
  return JSON.parse(fs.readFileSync(path.join(BLOCKS_DIR, 'manifest.json'), 'utf8'));
}

export function compileBlock(blockId, tokens, overrides = {}, options = {}) {
  const manifest = options.manifest || loadManifest();
  const meta = manifest.blocks.find((b) => b.id === blockId);
  if (!meta) throw new Error(`Unknown block ID: ${blockId}`);
  const rawHtml = fs.readFileSync(path.join(SKILL_DIR, meta.file), 'utf8');

  const slotDefaults = {};
  for (const [slotKey, spec] of Object.entries(meta.slots || {})) {
    if (spec && spec.default !== undefined) slotDefaults[slotKey] = spec.default;
  }
  const mergedSlots = { ...slotDefaults, ...overrides };
  const rendered = renderTemplate(rawHtml, tokens, mergedSlots, options);
  return { meta, html: rendered };
}

export function compileEmail(config, tokensOverride = {}, options = {}) {
  const defaultTokens = JSON.parse(fs.readFileSync(DEFAULT_TOKENS_PATH, 'utf8'));
  const configTokens = config && config.tokens && typeof config.tokens === 'object' ? config.tokens : {};
  const tokens = deepMerge(deepMerge(defaultTokens, configTokens), tokensOverride);
  const shellRaw = fs.readFileSync(path.join(BLOCKS_DIR, '_shell.html'), 'utf8');
  const manifest = options.manifest || loadManifest();

  if (!Array.isArray(config?.blocks) || config.blocks.length === 0) {
    throw new Error('Config must include a non-empty "blocks" array.');
  }

  const blockOptions = { ...options, manifest };
  const compiledBlocks = [];
  for (const entry of config.blocks) {
    const id = typeof entry === 'string' ? entry : entry.id;
    const overrides = typeof entry === 'string' ? {} : (entry.overrides || {});
    compiledBlocks.push(compileBlock(id, tokens, overrides, blockOptions));
  }

  const googleFontsLink = tokens.typography?.google_fonts_url
    ? `<link rel="stylesheet" href="${tokens.typography.google_fonts_url}">`
    : '';

  const fullHtml = renderTemplate(
    shellRaw,
    tokens,
    {
      email_title: config.email_title || config.name || tokens.brand.name,
      preheader: config.preheader || tokens.brand.tagline,
      google_fonts_link: googleFontsLink,
      blocks_html: compiledBlocks.map((b) => b.html).join('\n')
    },
    options
  );

  return { fullHtml, compiledBlocks, tokens };
}

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const key = a.slice(2);
      const next = argv[i + 1];
      if (next === undefined || next.startsWith('--')) {
        args[key] = true;
      } else {
        args[key] = next;
        i++;
      }
    }
  }
  return args;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = parseArgs(process.argv.slice(2));
  if (!args.blocks && !args.config) {
    console.error('Usage: node build-email.mjs --blocks HDR-01,HERO-01,PROD-03,FTR-01 [--title "..."] [--preheader "..."] [--tokens tokens.json] [--out email.html] [--universal-dir dir] [--preview] [--asset-prefix URL]');
    console.error('   or: node build-email.mjs --config email.json [--tokens tokens.json] [--out email.html] [--universal-dir dir] [--preview]');
    process.exit(1);
  }

  const config = args.config
    ? JSON.parse(fs.readFileSync(resolveInputPath(args.config), 'utf8'))
    : {
        email_title: args.title || 'Email Design System Preview',
        preheader: args.preheader || '',
        blocks: String(args.blocks).split(',').map((s) => s.trim()).filter(Boolean)
      };

  if (args.title) config.email_title = args.title;
  if (args.preheader) config.preheader = args.preheader;

  let tokensOverride = {};
  if (args.tokens) {
    const rawTheme = JSON.parse(fs.readFileSync(resolveInputPath(args.tokens), 'utf8'));
    tokensOverride = rawTheme.tokens && typeof rawTheme.tokens === 'object' ? rawTheme.tokens : rawTheme;
  }

  const previewMode = Boolean(args.preview);
  const options = { previewMode };
  if (Object.prototype.hasOwnProperty.call(args, 'asset-prefix')) {
    options.assetPrefix = args['asset-prefix'] === true ? '' : String(args['asset-prefix']);
  }

  const { fullHtml, compiledBlocks } = compileEmail(config, tokensOverride, options);

  const bytes = Buffer.byteLength(fullHtml, 'utf8');
  const kb = Number((bytes / 1024).toFixed(2));
  const sizeNote = `${bytes} bytes, ${kb} KB`;

  if (args.out) {
    fs.mkdirSync(path.dirname(path.resolve(args.out)), { recursive: true });
    fs.writeFileSync(path.resolve(args.out), fullHtml);
    console.log(`Built ${args.out} (${sizeNote}, ${compiledBlocks.length} blocks)`);
  } else {
    process.stdout.write(fullHtml);
  }

  if (bytes >= 102 * 1024) {
    console.error(`✗ HTML size is ${kb} KB — at or over Gmail's 102 KB clipping limit. Log the exact KB and reduce markup before Klaviyo export.`);
    process.exitCode = 1;
  } else if (bytes >= 90 * 1024) {
    console.error(`! HTML size is ${kb} KB — approaching Gmail's 102 KB clipping limit.`);
  }

  if (args['universal-dir']) {
    const uDir = path.resolve(args['universal-dir']);
    fs.mkdirSync(uDir, { recursive: true });
    for (const b of compiledBlocks) {
      const snippet = `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width: 600px; margin: 0 auto;">\n${b.html}\n</table>\n`;
      fs.writeFileSync(path.join(uDir, `${b.meta.id}.html`), snippet);
    }
    console.log(`Exported ${compiledBlocks.length} Klaviyo Universal Content blocks to ${uDir}`);
  }
}
