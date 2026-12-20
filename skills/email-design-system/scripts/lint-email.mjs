#!/usr/bin/env node
/**
 * lint-email.mjs
 * Lightweight email HTML, Outlook/Dark-Mode hygiene & Klaviyo Hybrid syntax checker
 * (zero external dependencies). For FlowCandy production QA, also run qa-audit.mjs.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { deepMerge, resolveInputPath } from './build-email.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_DIR = path.resolve(__dirname, '..');
const DEFAULT_TOKENS_PATH = path.join(SKILL_DIR, 'tokens/default-tokens.json');

function hexToRgb(hex) {
  if (typeof hex !== 'string') return null;
  const clean = hex.replace('#', '').trim();
  if (clean.length === 3) return [0, 1, 2].map((i) => parseInt(clean[i] + clean[i], 16));
  if (clean.length !== 6) return null;
  const vals = [parseInt(clean.slice(0, 2), 16), parseInt(clean.slice(2, 4), 16), parseInt(clean.slice(4, 6), 16)];
  return vals.some((v) => Number.isNaN(v)) ? null : vals;
}

function relativeLuminance([r, g, b]) {
  const [rs, gs, bs] = [r, g, b].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

export function contrastRatio(hex1, hex2) {
  const c1 = hexToRgb(hex1);
  const c2 = hexToRgb(hex2);
  if (!c1 || !c2) return null;
  const l1 = relativeLuminance(c1);
  const l2 = relativeLuminance(c2);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

export function lintTokens(tokens) {
  const errors = [];
  if (!tokens || !tokens.colors) {
    errors.push('Tokens JSON missing required "colors" object.');
    return errors;
  }
  const pairs = [
    ['text_primary on bg_surface', tokens.colors.text_primary, tokens.colors.bg_surface],
    ['text_secondary on bg_surface', tokens.colors.text_secondary, tokens.colors.bg_surface],
    ['accent_text on accent_primary', tokens.colors.accent_text, tokens.colors.accent_primary],
    ['text_inverse on bg_dark', tokens.colors.text_inverse, tokens.colors.bg_dark]
  ];
  for (const [label, fg, bg] of pairs) {
    const ratio = contrastRatio(fg, bg);
    if (ratio === null) {
      errors.push(`Invalid or missing hex color for contrast pair (${label}): fg=${fg}, bg=${bg}`);
    } else if (ratio < 4.5) {
      errors.push(`WCAG AA contrast failure (${label}): ${ratio.toFixed(2)}:1 (must be >= 4.5:1)`);
    }
  }
  return errors;
}

function checkAnchorIssues(html) {
  const errors = [];
  // Strip HTML comments before structural anchor scanning so MSO conditionals don't interfere
  const stripped = html.replace(/<!--[\s\S]*?-->/g, '');

  // Catch Klaviyo tags that emit their own <a> when wrapped inside an explicit <a>
  if (/<a\b[^>]*>[\s\S]*?\{%\s*(?:unsubscribe|manage_preferences)\s+['"][^'"]*['"]\s*%\}/i.test(stripped)) {
    errors.push('Nested <a> tag: Klaviyo {% unsubscribe \'...\' %} / {% manage_preferences \'...\' %} emits its own <a> element — use <a href="{% unsubscribe_link %}">Unsubscribe</a> instead.');
  }

  // Scan open/close <a> tags for literal nested <a> and <a> wrapping <table>
  const tagRegex = /<\/?a\b[^>]*>|<table\b[^>]*>/gi;
  let anchorDepth = 0;
  let nestedAnchorReported = false;
  let anchorTableReported = false;
  let match;
  while ((match = tagRegex.exec(stripped)) !== null) {
    const token = match[0].toLowerCase();
    if (token.startsWith('</a')) {
      if (anchorDepth > 0) anchorDepth--;
    } else if (token.startsWith('<a')) {
      if (anchorDepth > 0 && !nestedAnchorReported) {
        errors.push('Nested <a> element detected inside another <a> tag (invalid HTML; breaks email clients).');
        nestedAnchorReported = true;
      }
      anchorDepth++;
    } else if (token.startsWith('<table')) {
      if (anchorDepth > 0 && !anchorTableReported) {
        errors.push('Invalid <a> directly wrapping <table> detected (Outlook strips links around block tables; place <a> inside <td>).');
        anchorTableReported = true;
      }
    }
  }
  return errors;
}

export function lintEmailHtml(html, options = {}) {
  const { isFragment = false, label = 'email.html' } = options;
  const errors = [];
  const warnings = [];

  const bytes = Buffer.byteLength(html, 'utf8');
  const kb = Number((bytes / 1024).toFixed(2));

  if (!isFragment) {
    if (!/<!DOCTYPE html>/i.test(html)) errors.push('Missing <!DOCTYPE html> declaration.');
    if (!/<html[^>]*lang="[^"]+"/i.test(html)) errors.push('Missing lang attribute on <html>.');
    if (!/<meta[^>]*name="viewport"/i.test(html)) errors.push('Missing responsive viewport <meta> tag.');
    if (!/\{%\s*unsubscribe/i.test(html)) errors.push('Missing Klaviyo {% unsubscribe %} or {% unsubscribe_link %} compliance tag.');
    if (!/<meta[^>]*name=["']color-scheme["']/i.test(html)) errors.push('Missing <meta name="color-scheme">.');
    if (!/<meta[^>]*name=["']supported-color-schemes["']/i.test(html)) errors.push('Missing <meta name="supported-color-schemes">.');
    if (!/<!--\[if\s+mso/i.test(html)) errors.push('Missing Outlook MSO conditional comments.');
    if (bytes >= 102 * 1024) errors.push(`HTML size is ${kb} KB (${bytes} bytes) — at or over Gmail's 102 KB clipping limit.`);
    else if (bytes >= 90 * 1024) warnings.push(`HTML size is ${kb} KB (${bytes} bytes) — approaching Gmail's 102 KB clipping limit.`);
  }

  if (/<script[\s>]/i.test(html)) errors.push('Forbidden <script> tag found.');
  if (/display\s*:\s*(flex|inline-flex|grid|inline-grid)/i.test(html)) errors.push('Forbidden flexbox/grid CSS detected (breaks Outlook).');
  if (/position\s*:\s*(fixed|absolute)/i.test(html)) errors.push('Forbidden position: fixed/absolute detected.');

  // Catch CSS float: right in inline styles (unsupported in Outlook desktop)
  if (/style="[^"]*\bfloat\s*:\s*right\b/i.test(html) || /style='[^']*\bfloat\s*:\s*right\b/i.test(html)) {
    errors.push('Forbidden inline CSS float: right detected (unsupported in Outlook desktop; use a 2-cell presentation table).');
  }

  // Catch corrupted MSO ghost table interleaving inside a normal <tr> (e.g. </td><!--[if mso]></td><td><![endif]--><td)
  if (
    /<!--\[if\s+mso[^\]]*\]>\s*<\/td>\s*<td\b[^>]*>\s*<!\[endif\]-->\s*<td\b/i.test(html) ||
    /<\/td>\s*<!--\[if\s+mso[^\]]*\]>\s*<\/td>\s*<td\b[^>]*>\s*<!\[endif\]-->/i.test(html)
  ) {
    errors.push('Corrupted MSO ghost table interleaving detected: <!--[if mso]></td><td><![endif]--> sits adjacent to real <td> cells inside a <tr> (breaks Outlook table tree).');
  }

  // Catch nested <a> (including {% unsubscribe '...' %} inside <a>) and <a> wrapping <table>
  errors.push(...checkAnchorIssues(html));

  const regionTags = html.match(/<[a-z0-9]+[^>]*data-klaviyo-region="true"[^>]*>/gi) || [];
  if (regionTags.length === 0) {
    errors.push('No data-klaviyo-region="true" drop zones found.');
  }
  for (const tag of regionTags) {
    if (!/^<td\b/i.test(tag)) errors.push('data-klaviyo-region="true" must sit on a <td> element.');
    if (!/data-klaviyo-region-width-pixels="\d+"/i.test(tag)) errors.push('Missing data-klaviyo-region-width-pixels on Klaviyo region.');
  }

  const dupClass = html.match(/<[a-z0-9]+[^>]*\bclass="[^"]*"[^>]*\bclass="[^"]*"[^>]*>/gi) || [];
  if (dupClass.length > 0) errors.push('Duplicate class attribute on element.');

  const imgTags = html.match(/<img\b[^>]*>/gi) || [];
  const forbiddenUrlPattern = /(example\.com|placeholder\.com|via\.placeholder|loremflickr|unsplash\.com\/random|picsum\.photos)/i;
  for (const img of imgTags) {
    if (!/\balt="/i.test(img)) errors.push('Image missing alt attribute.');
    if (!/\bwidth="/i.test(img)) errors.push('Image missing explicit width attribute (required for Outlook).');
    const srcMatch = img.match(/\bsrc="([^"]*)"/i);
    if (!srcMatch || !srcMatch[1].trim()) {
      errors.push('Image has empty src attribute.');
    } else {
      const src = srcMatch[1].trim();
      if (forbiddenUrlPattern.test(src)) {
        errors.push(`Placeholder/fake domain URL detected: ${src}`);
      }
      if (!isFragment && /^\.\.?\//.test(src)) {
        errors.push(`Relative image src detected in full build: ${src} (use hosted https:// URLs or pass --asset-prefix).`);
      }
    }
  }

  const tableTags = html.match(/<table\b[^>]*>/gi) || [];
  const missingRoleTables = tableTags.filter((t) => !/role="presentation"/i.test(t));
  if (missingRoleTables.length > 0) errors.push(`${missingRoleTables.length} layout <table> tag(s) missing role="presentation".`);

  const unresolvedTokens = html.match(/\{\{tokens\.[a-zA-Z0-9_.]+\}\}/g) || [];
  if (!isFragment && unresolvedTokens.length > 0) {
    errors.push(`Unresolved design tokens: ${[...new Set(unresolvedTokens)].join(', ')}`);
  }

  return {
    label,
    ok: errors.length === 0,
    stats: {
      bytes,
      kb,
      klaviyoRegions: regionTags.length,
      klaviyoBlocks: (html.match(/class="[^"]*\bklaviyo-block\b[^"]*"/gi) || []).length,
      images: imgTags.length
    },
    floor: errors,
    warnings
  };
}

function parseCliArgs(argv) {
  const args = { positional: [] };
  const valueFlags = new Set(['tokens']);
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const key = a.slice(2);
      if (valueFlags.has(key) && argv[i + 1] !== undefined && !argv[i + 1].startsWith('--')) {
        args[key] = argv[++i];
      } else {
        args[key] = true;
      }
    } else {
      args.positional.push(a);
    }
  }
  return args;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = parseCliArgs(process.argv.slice(2));
  const file = args.positional[0];
  const asJson = Boolean(args.json);
  const isFragment = Boolean(args.fragment);
  const tokensPath = typeof args.tokens === 'string' ? args.tokens : null;

  if (!file && !tokensPath) {
    console.error('Usage: node lint-email.mjs <file.html> [--fragment] [--tokens tokens.json] [--json]');
    console.error('   or: node lint-email.mjs --tokens tokens.json [--json]');
    process.exit(1);
  }

  let report = null;
  let tokenErrors = [];

  if (tokensPath) {
    const defaultTokens = JSON.parse(fs.readFileSync(DEFAULT_TOKENS_PATH, 'utf8'));
    const rawTokens = JSON.parse(fs.readFileSync(resolveInputPath(tokensPath), 'utf8'));
    const override = rawTokens.tokens && typeof rawTokens.tokens === 'object' ? rawTokens.tokens : rawTokens;
    const mergedTokens = deepMerge(defaultTokens, override);
    tokenErrors = lintTokens(mergedTokens);
  }

  if (file) {
    const html = fs.readFileSync(path.resolve(file), 'utf8');
    report = lintEmailHtml(html, { isFragment, label: file });
    if (tokenErrors.length > 0) {
      report.floor.push(...tokenErrors);
      report.ok = false;
    }
  } else {
    report = {
      label: tokensPath,
      ok: tokenErrors.length === 0,
      stats: { tokensChecked: true },
      floor: tokenErrors,
      warnings: []
    };
  }

  if (asJson) {
    console.log(JSON.stringify(report, null, 2));
  } else if (file) {
    console.log(
      `[EDS CHECK] ${report.label} — ${report.ok ? 'PASS' : 'FAIL'} (${report.stats.kb} KB, ${report.stats.klaviyoRegions} Klaviyo regions, ${report.stats.klaviyoBlocks} editable blocks)`
    );
    for (const msg of report.floor) console.log(`  ✗ ${msg}`);
    for (const msg of report.warnings) console.log(`  ! ${msg}`);
  } else {
    console.log(`[EDS TOKENS] ${report.label} — ${report.ok ? 'PASS' : 'FAIL'}`);
    for (const msg of report.floor) console.log(`  ✗ ${msg}`);
  }

  process.exit(report.ok ? 0 : 1);
}
