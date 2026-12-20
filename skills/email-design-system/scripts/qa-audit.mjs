#!/usr/bin/env node
/**
 * qa-audit.mjs
 * FlowCandy Email QA Auditor — checks a built email HTML file against the
 * Implementation + PM Quality Control checklists and reports findings in a
 * consistent category / severity format (Markdown by default, JSON optional).
 *
 * Zero external dependencies. Node >= 18.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { contrastRatio, lintTokens } from './lint-email.mjs';
import { deepMerge, resolveInputPath } from './build-email.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_DIR = path.resolve(__dirname, '..');
const DEFAULT_TOKENS_PATH = path.join(SKILL_DIR, 'tokens/default-tokens.json');

export const GMAIL_CLIP_BYTES = 102 * 1024;
export const GMAIL_WARN_BYTES = 90 * 1024;

export const CATEGORIES = {
  'QA-SIZE': 'Gmail 102 KB clipping',
  'QA-DARK': 'Dark mode',
  'QA-OUTLOOK': 'Outlook rendering',
  'QA-CONTRAST': 'WCAG contrast',
  'QA-ALT': 'Alt text',
  'QA-LINK': 'Links and HTML validity',
  'QA-KLAVIYO': 'Merge tags and dynamic content',
  'QA-ASSET': 'Assets, placeholders, hosted images',
  'QA-MOBILE': 'Mobile responsiveness',
  'QA-MANUAL': 'Pre-send Klaviyo / PM checks'
};

const VOID_TAGS = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input',
  'link', 'meta', 'param', 'source', 'track', 'wbr'
]);

const PLACEHOLDER_ALT = /^(image|photo|picture|img|alt|alt text|placeholder|todo|lorem|untitled|graphic|banner|hero image)$/i;

const PLACEHOLDER_URL = /(yourstore\.example|example\.com|placeholder\.com|via\.placeholder|loremflickr|unsplash\.com\/random|picsum\.photos|localhost|127\.0\.0\.1|heywillevans\.github\.io\/email-design-system\/assets\/placeholders)/i;

const KLAVIYO_TYPOS = [
  [/unsubscribe_lnk/i, "{% unsubscribe_link %}"],
  [/unsubcribe/i, 'unsubscribe'],
  [/unsubcribe_link/i, '{% unsubscribe_link %}'],
  [/couponcode/i, "{% coupon_code 'NAME' %}"],
  [/manage_preference(?!s)/i, '{% manage_preferences_link %}'],
  [/manage_prefrences/i, '{% manage_preferences_link %}'],
  [/organi[sz]ation\.adress/i, '{{ organization.full_address }}']
];

export const MANUAL_CHECKS = [
  { id: 'QA-MANUAL-001', role: 'Implementation', item: 'Review campaign documentation before implementation.' },
  { id: 'QA-MANUAL-002', role: 'Implementation', item: 'Refresh on the client CSR and website.' },
  { id: 'QA-MANUAL-003', role: 'Implementation', item: 'Implement the email in Klaviyo (native drag-and-drop or hybrid import).' },
  { id: 'QA-MANUAL-004', role: 'Implementation', item: 'Confirm the Klaviyo email matches the approved design / design spec / brand tokens (font size, spacing, padding).' },
  { id: 'QA-MANUAL-005', role: 'Implementation', item: 'Live-check that every link opens the intended destination.' },
  { id: 'QA-MANUAL-006', role: 'Implementation', item: 'Live-test dynamic feeds so recommended / event products populate correctly.' },
  { id: 'QA-MANUAL-007', role: 'Implementation', item: 'Confirm the coupon is set up correctly (static vs dynamic) and works in a test send.' },
  { id: 'QA-MANUAL-008', role: 'Implementation', item: 'Double-check the Klaviyo mobile preview (layout, links, approved copy).' },
  { id: 'QA-MANUAL-009', role: 'Implementation', item: 'Document the exact HTML KB size from this audit in ClickUp (Gmail clips at 102 KB).' },
  { id: 'QA-MANUAL-010', role: 'Implementation', item: 'Preview desktop and mobile in Email on Acid and note formatting issues.' },
  { id: 'QA-MANUAL-011', role: 'Implementation', item: 'Resolve any Outlook formatting issues from Email on Acid (MSO / table / button markup).' },
  { id: 'QA-MANUAL-012', role: 'Implementation', item: 'Notify the PM that implementation is ready for QC.' },
  { id: 'QA-MANUAL-013', role: 'PM QC', item: 'Refresh on the client CSR/Playbook and website.' },
  { id: 'QA-MANUAL-014', role: 'PM QC', item: 'Check from name and from/reply-to address.' },
  { id: 'QA-MANUAL-015', role: 'PM QC', item: 'Check subject line.' },
  { id: 'QA-MANUAL-016', role: 'PM QC', item: 'Check preview text.' },
  { id: 'QA-MANUAL-017', role: 'PM QC', item: 'Review the email at a high level for anything obvious that sticks out.' },
  { id: 'QA-MANUAL-018', role: 'PM QC', item: 'Check grammar throughout the email.' },
  { id: 'QA-MANUAL-019', role: 'PM QC', item: 'Check all links (CTAs, hero, embedded copy links, navigation, product blocks).' },
  { id: 'QA-MANUAL-020', role: 'PM QC', item: 'Check alt text / preview text for each image.' },
  { id: 'QA-MANUAL-021', role: 'PM QC', item: 'Check that the coupon works and is set up correctly (static vs dynamic).' },
  { id: 'QA-MANUAL-022', role: 'PM QC', item: 'Confirm the Klaviyo version matches the approved design / design spec / brand tokens.' },
  { id: 'QA-MANUAL-023', role: 'PM QC', item: 'Double-check the mobile version (layout, links, correct copy).' },
  { id: 'QA-MANUAL-024', role: 'PM QC', item: 'Confirm UTMs are enabled and Smart Sending is turned off if necessary.' },
  { id: 'QA-MANUAL-025', role: 'PM QC', item: 'Double-check the send segment and notify the Success Manager if anything is unclear.' },
  { id: 'QA-MANUAL-026', role: 'PM QC', item: 'Re-open the implementation task and tell the developer about anything that needs fixing.' },
  { id: 'QA-MANUAL-027', role: 'PM QC', item: 'Close the QC task only after fixes have been re-checked.' }
];

function kbFromBytes(bytes) {
  return Number((bytes / 1024).toFixed(2));
}

function snippetOf(text, max = 140) {
  return String(text || '').replace(/\s+/g, ' ').trim().slice(0, max);
}

function stripComments(html) {
  return html.replace(/<!--[\s\S]*?-->/g, '');
}

function attr(tag, name) {
  const re = new RegExp(`\\b${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i');
  const m = tag.match(re);
  if (!m) return null;
  return m[2] ?? m[3] ?? m[4] ?? '';
}

function parseStyle(style) {
  const out = {};
  if (!style) return out;
  for (const part of style.split(';')) {
    const idx = part.indexOf(':');
    if (idx === -1) continue;
    out[part.slice(0, idx).trim().toLowerCase()] = part.slice(idx + 1).trim();
  }
  return out;
}

function firstHex(value) {
  if (!value) return null;
  const m = String(value).match(/#([0-9a-f]{3}|[0-9a-f]{6})\b/i);
  return m ? m[0] : null;
}

function isDecorativeImage(tag) {
  const alt = attr(tag, 'alt');
  const width = attr(tag, 'width');
  const height = attr(tag, 'height');
  const role = (attr(tag, 'role') || '').toLowerCase();
  const cls = (attr(tag, 'class') || '').toLowerCase();
  if (role === 'presentation' || role === 'none') return true;
  if (/\b(spacer|pixel|tracker|decorative)\b/.test(cls)) return true;
  if ((width === '1' || height === '1') && (alt === '' || alt === null)) return true;
  return false;
}

class Reporter {
  constructor() {
    this.findings = [];
    this.counts = {};
  }

  add(category, severity, message, extra = {}) {
    this.counts[category] = (this.counts[category] || 0) + 1;
    const n = String(this.counts[category]).padStart(3, '0');
    this.findings.push({
      id: `${category}-${n}`,
      category,
      categoryName: CATEGORIES[category],
      severity,
      message,
      location: extra.location || '',
      snippet: extra.snippet || '',
      remediation: extra.remediation || ''
    });
  }
}

function checkSize(html, report) {
  const bytes = Buffer.byteLength(html, 'utf8');
  const kb = kbFromBytes(bytes);
  if (bytes >= GMAIL_CLIP_BYTES) {
    report.add('QA-SIZE', 'Blocker', `HTML size is ${kb} KB (${bytes} bytes) — at or over Gmail's 102 KB clipping limit.`, {
      location: 'document',
      snippet: `${bytes} bytes / ${kb} KB`,
      remediation: 'Reduce markup, comments, or repeated inline styles until the file is under 102 KB, then re-log the exact KB in ClickUp.'
    });
  } else if (bytes >= GMAIL_WARN_BYTES) {
    report.add('QA-SIZE', 'Warning', `HTML size is ${kb} KB (${bytes} bytes) — approaching Gmail's 102 KB clipping limit.`, {
      location: 'document',
      snippet: `${bytes} bytes / ${kb} KB`,
      remediation: 'Trim unused CSS/comments and keep a safe margin below 102 KB before send.'
    });
  }
  return { bytes, kb };
}

function checkDarkMode(html, report) {
  if (!/<meta[^>]*name=["']color-scheme["'][^>]*>/i.test(html)) {
    report.add('QA-DARK', 'Blocker', 'Missing <meta name="color-scheme">.', {
      location: 'head',
      remediation: 'Add <meta name="color-scheme" content="light dark"> in <head>.'
    });
  }
  if (!/<meta[^>]*name=["']supported-color-schemes["'][^>]*>/i.test(html)) {
    report.add('QA-DARK', 'Blocker', 'Missing <meta name="supported-color-schemes">.', {
      location: 'head',
      remediation: 'Add <meta name="supported-color-schemes" content="light dark"> in <head>.'
    });
  }
  if (!/@media\s*\(\s*prefers-color-scheme\s*:\s*dark\s*\)/i.test(html)) {
    report.add('QA-DARK', 'Blocker', 'Missing @media (prefers-color-scheme: dark) rules.', {
      location: 'style',
      remediation: 'Add dark-mode CSS for canvas, surface, text, buttons, and logo swap classes.'
    });
  }
  if (!/\[data-ogsc\]/i.test(html) || !/\[data-ogsb\]/i.test(html)) {
    report.add('QA-DARK', 'Warning', 'Missing Outlook.com dark-mode selectors [data-ogsc] / [data-ogsb].', {
      location: 'style',
      remediation: 'Duplicate dark-mode rules under [data-ogsc] and [data-ogsb] so Outlook.com does not invert colors inconsistently.'
    });
  }
  if (!/:root\s*\{[^}]*color-scheme\s*:/i.test(html)) {
    report.add('QA-DARK', 'Warning', 'Missing :root { color-scheme: ... } CSS declaration.', {
      location: 'style',
      remediation: 'Declare color-scheme on :root in addition to the meta tags.'
    });
  }

  const hasLightLogo = /class=["'][^"']*\blight-only\b/i.test(html) && /<img\b/i.test(html);
  const hasDarkLogo = /class=["'][^"']*\bdark-only\b/i.test(html);
  if (hasLightLogo && !hasDarkLogo) {
    report.add('QA-DARK', 'Warning', 'Light-mode logo is present without a dark-mode logo swap.', {
      location: 'logo',
      remediation: 'Provide a dark-mode logo (dark-only) or a wordmark fallback so the mark stays visible on inverted backgrounds.'
    });
  }
}

function checkOutlook(html, report) {
  if (!/<!--\[if\s+mso/i.test(html)) {
    report.add('QA-OUTLOOK', 'Blocker', 'Missing MSO conditional comments for Outlook.', {
      location: 'document',
      remediation: 'Add Outlook <!--[if mso]> conditionals for OfficeDocumentSettings, 600px ghost tables, and button padding.'
    });
  }
  if (!/<table\b/i.test(html)) {
    report.add('QA-OUTLOOK', 'Blocker', 'No table-based layout found.', {
      location: 'document',
      remediation: 'Rebuild layout with nested presentation tables; Outlook desktop ignores modern CSS layout.'
    });
  }
  if (/display\s*:\s*(flex|inline-flex|grid|inline-grid)/i.test(html)) {
    report.add('QA-OUTLOOK', 'Blocker', 'Flexbox or grid CSS detected.', {
      location: 'style',
      remediation: 'Replace flex/grid with presentation tables and td columns.'
    });
  }
  if (/position\s*:\s*(fixed|absolute)/i.test(html)) {
    report.add('QA-OUTLOOK', 'Blocker', 'position:fixed or position:absolute detected.', {
      location: 'style',
      remediation: 'Remove absolute/fixed positioning; keep content in normal table flow.'
    });
  }
  if (/style=["'][^"']*\bfloat\s*:\s*right\b/i.test(html)) {
    report.add('QA-OUTLOOK', 'Blocker', 'Inline float:right detected.', {
      location: 'style',
      remediation: 'Use a two-cell presentation table instead of float:right.'
    });
  }

  const stripped = stripComments(html);
  const anchorWrapRe = /<a\b[^>]*>([\s\S]*?)<\/a>/gi;
  let anchorWrap;
  while ((anchorWrap = anchorWrapRe.exec(stripped)) !== null) {
    if (/<table\b/i.test(anchorWrap[1])) {
      report.add('QA-OUTLOOK', 'Blocker', 'An <a> tag wraps a <table>. Outlook strips those links.', {
        location: 'a > table',
        snippet: snippetOf(anchorWrap[0]),
        remediation: 'Place the <a> inside the <td>, not around the table.'
      });
      break;
    }
  }

  const fontDecls = [];
  for (const styleAttr of html.match(/style\s*=\s*("([^"]*)"|'([^']*)')/gi) || []) {
    const raw = styleAttr.replace(/^style\s*=\s*["']/, '').replace(/["']$/, '');
    const family = parseStyle(raw)['font-family'];
    if (family) fontDecls.push(family);
  }
  for (const cssDecl of html.match(/font-family\s*:\s*[^;}{]+/gi) || []) {
    fontDecls.push(cssDecl.replace(/^font-family\s*:\s*/i, '').trim());
  }
  for (const decl of fontDecls) {
    if (/^inherit\b/i.test(decl)) continue;
    if (!/(serif|sans-serif|monospace|cursive|fantasy|arial|georgia|helvetica|verdana|tahoma|times)/i.test(decl)) {
      report.add('QA-OUTLOOK', 'Warning', `Font stack may lack an email-safe fallback: ${snippetOf(decl, 80)}`, {
        location: 'font-family',
        snippet: snippetOf(decl, 80),
        remediation: "Append a generic fallback such as Arial, sans-serif or Georgia, serif."
      });
      break;
    }
  }

  const hasVml = /<v:roundrect\b/i.test(html) || /<v:rect\b/i.test(html);
  const hasMsoButton = /mso-padding-alt|mso-text-raise/i.test(html);
  const hasButton = /<a\b[^>]*(klaviyo-block|dm-btn|text-transform:\s*uppercase)/i.test(html) || /class=["'][^"']*\bdm-btn\b/i.test(html);
  if (hasButton && !hasVml && !hasMsoButton) {
    report.add('QA-OUTLOOK', 'Warning', 'CTA buttons have neither VML nor MSO padding/text-raise fallbacks.', {
      location: 'cta',
      remediation: 'Add MSO button padding (mso-padding-alt / mso-text-raise) or a VML roundrect fallback.'
    });
  }

  const tables = html.match(/<table\b[^>]*>/gi) || [];
  const missingRole = tables.filter((t) => !/role=["']presentation["']/i.test(t));
  if (missingRole.length > 0) {
    report.add('QA-OUTLOOK', 'Warning', `${missingRole.length} layout <table> tag(s) missing role="presentation".`, {
      location: 'table',
      snippet: snippetOf(missingRole[0]),
      remediation: 'Add role="presentation" plus cellpadding="0" cellspacing="0" border="0" on layout tables.'
    });
  }
}

function checkImages(html, report, mode) {
  const imgs = html.match(/<img\b[^>]*>/gi) || [];
  imgs.forEach((tag, idx) => {
    const loc = `img[${idx + 1}]`;
    const alt = attr(tag, 'alt');
    const src = (attr(tag, 'src') || '').trim();
    const width = attr(tag, 'width');
    const height = attr(tag, 'height');
    const decorative = isDecorativeImage(tag);

    if (alt === null) {
      report.add('QA-ALT', 'Blocker', 'Image is missing an alt attribute.', {
        location: loc,
        snippet: snippetOf(tag),
        remediation: 'Add descriptive alt text, or alt="" only for decorative/spacer images.'
      });
    } else if (alt.trim() === '' && !decorative) {
      report.add('QA-ALT', 'Blocker', 'Content image has empty alt text.', {
        location: loc,
        snippet: snippetOf(tag),
        remediation: 'Write descriptive alt text. Reserve alt="" for decorative or spacer images.'
      });
    } else if (alt && PLACEHOLDER_ALT.test(alt.trim())) {
      report.add('QA-ALT', 'Blocker', `Placeholder alt text detected: "${alt.trim()}".`, {
        location: loc,
        snippet: snippetOf(tag),
        remediation: 'Replace placeholder alt text with a short description of the image content.'
      });
    }

    if (!width) {
      report.add('QA-OUTLOOK', 'Blocker', 'Image is missing an explicit width attribute.', {
        location: loc,
        snippet: snippetOf(tag),
        remediation: 'Set width (and height when the asset dimensions are known) so Outlook does not resize unpredictably.'
      });
    } else if (!height) {
      report.add('QA-OUTLOOK', 'Warning', 'Image is missing an explicit height attribute.', {
        location: loc,
        snippet: snippetOf(tag),
        remediation: 'Add a height attribute when the asset dimensions are known. CSS height:auto is not enough for Outlook.'
      });
    }

    if (!src) {
      report.add('QA-ASSET', 'Blocker', 'Image has an empty src.', {
        location: loc,
        snippet: snippetOf(tag),
        remediation: 'Point src at a hosted https:// image, preferably on the Klaviyo CDN.'
      });
    } else if (/^\.\.?\//.test(src)) {
      report.add('QA-ASSET', mode === 'eds' ? 'Warning' : 'Blocker', `Relative image src detected: ${src}`, {
        location: loc,
        snippet: snippetOf(tag),
        remediation: 'Upload the asset and use a hosted https:// URL.'
      });
    } else if (PLACEHOLDER_URL.test(src)) {
      report.add('QA-ASSET', mode === 'eds' ? 'Warning' : 'Blocker', `Placeholder or non-production image URL: ${src}`, {
        location: loc,
        snippet: snippetOf(src),
        remediation: 'Replace foundation placeholder images with real brand assets uploaded to Klaviyo.'
      });
    }
  });
  return imgs.length;
}

function checkLinksAndHtml(html, report, mode) {
  const stripped = stripComments(html);
  const anchors = stripped.match(/<a\b[^>]*>/gi) || [];
  let marketingHttps = 0;
  let marketingWithUtm = 0;

  anchors.forEach((tag, idx) => {
    const loc = `a[${idx + 1}]`;
    const href = attr(tag, 'href');
    if (href === null) {
      report.add('QA-LINK', 'Blocker', 'Link is missing an href attribute.', {
        location: loc,
        snippet: snippetOf(tag),
        remediation: 'Add a real destination URL, mailto:, tel:, sms:, or a Klaviyo link tag.'
      });
      return;
    }
    const value = href.trim();
    if (!value) {
      report.add('QA-LINK', 'Blocker', 'Link has an empty href.', {
        location: loc,
        snippet: snippetOf(tag),
        remediation: 'Replace the empty href with the approved destination URL.'
      });
      return;
    }
    if (value === '#' || value === '#/' || /^javascript:/i.test(value)) {
      report.add('QA-LINK', 'Blocker', `Placeholder or unsafe href: ${value}`, {
        location: loc,
        snippet: snippetOf(tag),
        remediation: 'Replace # / javascript: links with the real destination.'
      });
      return;
    }
    if (/^mailto:/i.test(value)) {
      const addr = value.slice(7).split('?')[0];
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(addr) && !/\{\{|\{%/.test(addr)) {
        report.add('QA-LINK', 'Blocker', `Malformed mailto: href: ${value}`, {
          location: loc,
          snippet: snippetOf(tag),
          remediation: 'Use mailto:name@domain.tld with a valid address.'
        });
      }
      return;
    }
    if (/^(tel:|sms:)/i.test(value)) {
      const num = value.replace(/^(tel:|sms:)/i, '').split('?')[0];
      if (!num || (!/^[+\d().\-\s]+$/.test(num) && !/\{\{|\{%/.test(num))) {
        report.add('QA-LINK', 'Blocker', `Malformed ${value.startsWith('sms:') ? 'sms' : 'tel'} href: ${value}`, {
          location: loc,
          snippet: snippetOf(tag),
          remediation: 'Use tel:+15551234567 or sms:12345?body=KEYWORD with a real number/shortcode.'
        });
      }
      return;
    }
    if (/\{\{|\{%/.test(value)) return;
    if (PLACEHOLDER_URL.test(value) || /yourstore\.example/i.test(value)) {
      report.add('QA-LINK', mode === 'eds' ? 'Warning' : 'Blocker', `Placeholder or non-production link URL: ${value}`, {
        location: loc,
        snippet: snippetOf(tag),
        remediation: 'Replace foundation URLs with the client store URLs from the approved design / brand tokens.'
      });
    }
    if (/^https?:\/\//i.test(value) && !/unsubscribe|manage.?preferen/i.test(value)) {
      marketingHttps += 1;
      if (/[?&]utm_(source|medium|campaign)=/i.test(value)) marketingWithUtm += 1;
    }
  });

  if (marketingHttps > 0 && marketingWithUtm > 0 && marketingWithUtm < marketingHttps) {
    report.add('QA-LINK', 'Warning', `UTM parameters are present on ${marketingWithUtm}/${marketingHttps} marketing links.`, {
      location: 'links',
      remediation: 'Either add UTMs consistently in HTML or rely on Klaviyo campaign UTM settings and confirm that setting in QC.'
    });
  } else if (marketingHttps > 0 && marketingWithUtm === 0) {
    report.add('QA-LINK', 'Warning', 'Marketing https links have no UTM parameters in HTML.', {
      location: 'links',
      remediation: 'Confirm Klaviyo campaign UTM tracking is enabled, or add utm_source/utm_medium/utm_campaign on destination URLs.'
    });
  }

  const stack = [];
  const tagRe = /<\/?([a-zA-Z][a-zA-Z0-9:-]*)\b[^>]*\/?>/g;
  let match;
  while ((match = tagRe.exec(stripped)) !== null) {
    const raw = match[0];
    const name = match[1].toLowerCase();
    if (raw.startsWith('</')) {
      if (VOID_TAGS.has(name)) continue;
      const last = stack.pop();
      if (!last) {
        report.add('QA-LINK', 'Blocker', `Unexpected closing tag </${name}>.`, {
          location: `</${name}>`,
          snippet: snippetOf(raw),
          remediation: 'Remove the extra closing tag or restore the missing opener.'
        });
        break;
      }
      if (last !== name) {
        report.add('QA-LINK', 'Blocker', `Mismatched HTML tags: expected </${last}> but found </${name}>.`, {
          location: `</${name}>`,
          snippet: snippetOf(raw),
          remediation: 'Close tags in reverse open order so the email DOM stays valid.'
        });
        break;
      }
    } else if (!VOID_TAGS.has(name) && !/\/>$/.test(raw) && name !== '!doctype') {
      stack.push(name);
    }
  }
  if (stack.length > 0) {
    report.add('QA-LINK', 'Blocker', `Unclosed HTML tag(s): ${stack.slice(-5).map((t) => `<${t}>`).join(', ')}.`, {
      location: 'document',
      remediation: 'Close every non-void element before export.'
    });
  }

  return anchors.length;
}

function checkKlaviyo(html, report) {
  const openVar = (html.match(/\{\{/g) || []).length;
  const closeVar = (html.match(/\}\}/g) || []).length;
  if (openVar !== closeVar) {
    report.add('QA-KLAVIYO', 'Blocker', `Unbalanced Klaviyo variable braces: {{ × ${openVar}, }} × ${closeVar}.`, {
      location: 'merge tags',
      remediation: 'Balance every {{ ... }} pair and remove stray braces.'
    });
  }
  const openBlock = (html.match(/\{%/g) || []).length;
  const closeBlock = (html.match(/%\}/g) || []).length;
  if (openBlock !== closeBlock) {
    report.add('QA-KLAVIYO', 'Blocker', `Unbalanced Klaviyo block tags: {% × ${openBlock}, %} × ${closeBlock}.`, {
      location: 'merge tags',
      remediation: 'Balance every {% ... %} pair, including for/endfor and if/endif.'
    });
  }

  for (const [re, hint] of KLAVIYO_TYPOS) {
    if (re.test(html)) {
      report.add('QA-KLAVIYO', 'Blocker', `Possible Klaviyo tag typo matching ${re}.`, {
        location: 'merge tags',
        remediation: `Use the correct tag, e.g. ${hint}.`
      });
    }
  }

  if (!/\{%\s*unsubscribe(?:_link)?\b/i.test(html)) {
    report.add('QA-KLAVIYO', 'Blocker', 'Missing Klaviyo unsubscribe compliance tag.', {
      location: 'footer',
      remediation: 'Add <a href="{% unsubscribe_link %}">Unsubscribe</a> in the footer. Never nest {% unsubscribe %} inside an <a>.'
    });
  }
  if (!/\{%\s*manage_preferences(?:_link)?\b/i.test(html)) {
    report.add('QA-KLAVIYO', 'Warning', 'Missing Klaviyo manage-preferences tag.', {
      location: 'footer',
      remediation: 'Add <a href="{% manage_preferences_link %}">Manage Preferences</a> beside unsubscribe.'
    });
  }
  if (!/\{\{\s*organization\.full_address\s*\}\}/i.test(html)) {
    report.add('QA-KLAVIYO', 'Warning', 'Missing {{ organization.full_address }} compliance field.', {
      location: 'footer',
      remediation: 'Render the organization mailing address from Klaviyo organization settings.'
    });
  }

  const stripped = stripComments(html);
  if (/<a\b[^>]*>[\s\S]*?\{%\s*(?:unsubscribe|manage_preferences)\s+['"][^'"]*['"]\s*%\}/i.test(stripped)) {
    report.add('QA-KLAVIYO', 'Blocker', 'Nested <a>: {% unsubscribe %} / {% manage_preferences %} already emit their own link.', {
      location: 'footer',
      remediation: 'Use href="{% unsubscribe_link %}" / href="{% manage_preferences_link %}" instead.'
    });
  }

  const couponTags = html.match(/\{%[^%]*coupon[^%]*%\}/gi) || [];
  for (const tag of couponTags) {
    if (!/\{%\s*coupon_code\s+['"][^'"]+['"]\s*%\}/i.test(tag)) {
      report.add('QA-KLAVIYO', 'Blocker', `Malformed coupon tag: ${snippetOf(tag)}`, {
        location: 'coupon',
        snippet: snippetOf(tag),
        remediation: "Use {% coupon_code 'COUPON_NAME' %} with the exact Klaviyo coupon name."
      });
    }
  }
  if (/coupon/i.test(html) && couponTags.length === 0 && !/\b[A-Z0-9]{4,}\b/.test(html)) {
    report.add('QA-KLAVIYO', 'Warning', 'Coupon language found without a {% coupon_code %} tag or obvious static code.', {
      location: 'coupon',
      remediation: 'Use a dynamic {% coupon_code %} tag or a clearly labeled static code, then live-test it.'
    });
  }

  const feedRefs = html.match(/feeds\.[A-Za-z0-9_.]+/g) || [];
  for (const ref of feedRefs) {
    if (!/^feeds\.[A-Za-z0-9_]+\.\d+\.[A-Za-z0-9_]+$/.test(ref) && !/^feeds\.[A-Za-z0-9_]+$/.test(ref)) {
      report.add('QA-KLAVIYO', 'Blocker', `Malformed catalog feed reference: ${ref}`, {
        location: 'feeds',
        snippet: ref,
        remediation: 'Use feeds.FeedName.0.field syntax, or a {% for item in feeds.FeedName %} loop.'
      });
    }
  }
  if (/feeds\.[A-Za-z0-9_]+\.\d+\./i.test(html) || /\{%\s*for\s+\w+\s+in\s+feeds\./i.test(html)) {
    report.add('QA-KLAVIYO', 'Warning', 'Catalog feed markup detected — live population still needs a Klaviyo preview.', {
      location: 'feeds',
      remediation: 'Preview the feed in Klaviyo with a real profile and confirm products, prices, and URLs populate.'
    });
  }
}

function checkContrast(html, report, tokens) {
  const tags = html.match(/<(?:a|p|h[1-6]|span|td|div)\b[^>]*style=["'][^"']+["'][^>]*>/gi) || [];
  let checked = 0;
  for (const tag of tags) {
    const styles = parseStyle(attr(tag, 'style') || '');
    const fg = firstHex(styles.color);
    const bg = firstHex(styles['background-color'] || styles.background);
    if (!fg || !bg) continue;
    const ratio = contrastRatio(fg, bg);
    if (ratio === null) continue;
    checked += 1;
    const fontSize = parseFloat(styles['font-size'] || '16');
    const min = fontSize >= 18 || (fontSize >= 14 && /bold|[7-9]00/.test(styles['font-weight'] || '')) ? 3 : 4.5;
    if (ratio < min) {
      report.add('QA-CONTRAST', 'Blocker', `Contrast ${ratio.toFixed(2)}:1 is below WCAG ${min}:1 (${fg} on ${bg}).`, {
        location: snippetOf(tag, 40),
        snippet: snippetOf(tag),
        remediation: 'Darken the text or lighten/darken the background until the pair meets WCAG AA.'
      });
    }
  }

  const tdRe = /<td\b[^>]*>/gi;
  let tdMatch;
  while ((tdMatch = tdRe.exec(html)) !== null) {
    const td = tdMatch[0];
    const bg = firstHex(attr(td, 'bgcolor') || '') || firstHex(parseStyle(attr(td, 'style') || '')['background-color']);
    if (!bg) continue;
    const after = html.slice(tdMatch.index + td.length, tdMatch.index + td.length + 800);
    const closeIdx = after.search(/<\/td>/i);
    const inner = closeIdx === -1 ? after : after.slice(0, closeIdx);
    if (/<table\b/i.test(inner)) continue;
    const a = inner.match(/<a\b[^>]*>/i)?.[0];
    if (!a) continue;
    const aStyle = attr(a, 'style') || '';
    const isButton = /\bdm-btn\b/i.test(a) || /mso-padding-alt/i.test(aStyle) || /display\s*:\s*inline-block/i.test(aStyle);
    if (!isButton) continue;
    const fg = firstHex(parseStyle(aStyle).color);
    if (!fg) continue;
    const ratio = contrastRatio(fg, bg);
    if (ratio !== null && ratio < 4.5) {
      report.add('QA-CONTRAST', 'Blocker', `CTA contrast ${ratio.toFixed(2)}:1 is below 4.5:1 (${fg} on ${bg}).`, {
        location: 'cta',
        snippet: snippetOf(a),
        remediation: 'Adjust button label and fill colors so the CTA meets WCAG AA.'
      });
    }
  }

  if (tokens) {
    for (const msg of lintTokens(tokens)) {
      report.add('QA-CONTRAST', 'Blocker', msg, {
        location: 'tokens',
        remediation: 'Update tokens.json so text/background and CTA pairs meet 4.5:1.'
      });
    }
  }

  return checked;
}

function checkMobile(html, report) {
  if (!/<meta[^>]*name=["']viewport["'][^>]*>/i.test(html)) {
    report.add('QA-MOBILE', 'Blocker', 'Missing responsive viewport meta tag.', {
      location: 'head',
      remediation: 'Add <meta name="viewport" content="width=device-width, initial-scale=1.0">.'
    });
  }
  if (!/@media[^{]*max-width:\s*600px/i.test(html)) {
    report.add('QA-MOBILE', 'Warning', 'Missing max-width:600px mobile media query.', {
      location: 'style',
      remediation: 'Add mobile stacking rules (.stack-col, .mobile-pad, .mobile-full) under a 600px media query.'
    });
  }
  if (!/max-width:\s*600px/i.test(html) && !/width=["']600["']/i.test(html)) {
    report.add('QA-MOBILE', 'Warning', 'No 600px container width detected.', {
      location: 'layout',
      remediation: 'Keep the email container at 600px for desktop and fluid on mobile.'
    });
  }
}

function addManualChecks(report) {
  for (const check of MANUAL_CHECKS) {
    report.findings.push({
      id: check.id,
      category: 'QA-MANUAL',
      categoryName: CATEGORIES['QA-MANUAL'],
      severity: 'Manual Check',
      message: check.item,
      location: check.role,
      snippet: '',
      remediation: 'Complete this step in Klaviyo / Email on Acid / ClickUp. The HTML auditor cannot verify it.'
    });
  }
}

export function auditEmailHtml(html, options = {}) {
  const {
    label = 'email.html',
    mode = 'production',
    tokens = null,
    includeManual = true
  } = options;

  const report = new Reporter();
  const size = checkSize(html, report);
  checkDarkMode(html, report);
  checkOutlook(html, report);
  const images = checkImages(html, report, mode);
  const links = checkLinksAndHtml(html, report, mode);
  checkKlaviyo(html, report);
  checkContrast(html, report, tokens);
  checkMobile(html, report);
  if (includeManual) addManualChecks(report);

  const blockers = report.findings.filter((f) => f.severity === 'Blocker');
  const warnings = report.findings.filter((f) => f.severity === 'Warning');
  const manuals = report.findings.filter((f) => f.severity === 'Manual Check');

  return {
    label,
    mode,
    ok: blockers.length === 0,
    stats: {
      bytes: size.bytes,
      kb: size.kb,
      gmailClipKb: 102,
      images,
      links,
      blockers: blockers.length,
      warnings: warnings.length,
      manualChecks: manuals.length
    },
    findings: report.findings
  };
}

export function formatMarkdown(result) {
  const lines = [];
  lines.push(`# Email QA Audit — ${result.label}`);
  lines.push('');
  lines.push(`- **Result:** ${result.ok ? 'PASS' : 'FAIL'}`);
  lines.push(`- **Mode:** ${result.mode}`);
  lines.push(`- **HTML size:** ${result.stats.kb} KB (${result.stats.bytes} bytes) — log this exact KB in ClickUp`);
  lines.push(`- **Gmail clip limit:** 102 KB`);
  lines.push(`- **Blockers:** ${result.stats.blockers} · **Warnings:** ${result.stats.warnings} · **Manual checks:** ${result.stats.manualChecks}`);
  lines.push(`- **Images:** ${result.stats.images} · **Links:** ${result.stats.links}`);
  lines.push('');

  const automated = result.findings.filter((f) => f.severity !== 'Manual Check');
  lines.push('## Automated findings');
  lines.push('');
  if (automated.length === 0) {
    lines.push('No automated blockers or warnings.');
    lines.push('');
  } else {
    const byCat = new Map();
    for (const f of automated) {
      if (!byCat.has(f.category)) byCat.set(f.category, []);
      byCat.get(f.category).push(f);
    }
    for (const [cat, items] of byCat) {
      lines.push(`### ${cat} — ${CATEGORIES[cat]}`);
      lines.push('');
      for (const f of items) {
        lines.push(`- **${f.severity}** \`${f.id}\` — ${f.message}`);
        if (f.location) lines.push(`  - Location: ${f.location}`);
        if (f.snippet) lines.push(`  - Snippet: \`${f.snippet.replace(/`/g, "'")}\``);
        if (f.remediation) lines.push(`  - Remediation: ${f.remediation}`);
      }
      lines.push('');
    }
  }

  lines.push('## Manual checks (Klaviyo / PM)');
  lines.push('');
  lines.push('These items cannot be verified from HTML alone. Complete them before send and log status in ClickUp.');
  lines.push('');
  for (const f of result.findings.filter((x) => x.severity === 'Manual Check')) {
    lines.push(`- **Manual Check** \`${f.id}\` (${f.location}) — ${f.message}`);
  }
  lines.push('');
  return lines.join('\n');
}

function parseCliArgs(argv) {
  const args = { positional: [] };
  const valueFlags = new Set(['tokens', 'out', 'mode']);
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

function loadTokens(tokensPath) {
  const defaultTokens = JSON.parse(fs.readFileSync(DEFAULT_TOKENS_PATH, 'utf8'));
  const rawTokens = JSON.parse(fs.readFileSync(resolveInputPath(tokensPath), 'utf8'));
  const override = rawTokens.tokens && typeof rawTokens.tokens === 'object' ? rawTokens.tokens : rawTokens;
  return deepMerge(defaultTokens, override);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = parseCliArgs(process.argv.slice(2));
  const file = args.positional[0];
  if (!file) {
    console.error('Usage: node qa-audit.mjs <file.html> [--json] [--md] [--out report.md] [--tokens tokens.json] [--mode production|eds]');
    process.exit(1);
  }

  const html = fs.readFileSync(path.resolve(file), 'utf8');
  const mode = args.mode === 'eds' ? 'eds' : 'production';
  const tokens = typeof args.tokens === 'string' ? loadTokens(args.tokens) : null;
  const result = auditEmailHtml(html, { label: file, mode, tokens });
  const markdown = formatMarkdown(result);

  if (args.out) {
    const outPath = path.resolve(String(args.out));
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, args.json ? JSON.stringify(result, null, 2) : markdown);
  }

  if (args.json) {
    console.log(JSON.stringify(result, null, 2));
  } else {
    console.log(markdown);
  }

  process.exit(result.ok ? 0 : 1);
}
