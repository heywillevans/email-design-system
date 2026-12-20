import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { compileEmail, loadManifest } from '../skills/email-design-system/scripts/build-email.mjs';
import {
  auditEmailHtml,
  formatMarkdown,
  GMAIL_CLIP_BYTES
} from '../skills/email-design-system/scripts/qa-audit.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FIXTURES = path.join(__dirname, 'fixtures/qa');

function readFixture(name) {
  return fs.readFileSync(path.join(FIXTURES, name), 'utf8');
}

function findingsBy(result, category, severity) {
  return result.findings.filter((f) => f.category === category && (!severity || f.severity === severity));
}

test('passing production fixture has zero blockers and reports exact KB', () => {
  const html = readFixture('pass-production.html');
  const result = auditEmailHtml(html, { label: 'pass-production.html', mode: 'production' });
  assert.equal(result.ok, true, formatMarkdown(result));
  assert.equal(result.stats.blockers, 0);
  assert.equal(result.stats.bytes, Buffer.byteLength(html, 'utf8'));
  assert.equal(result.stats.kb, Number((result.stats.bytes / 1024).toFixed(2)));
  assert.ok(result.findings.some((f) => f.severity === 'Manual Check'));
  const md = formatMarkdown(result);
  assert.match(md, /HTML size:/);
  assert.match(md, /Manual checks/);
});

test('compiled EDS sample passes in eds mode and reports manual checks', () => {
  const sample = compileEmail(
    {
      email_title: 'Sample Composed Email',
      preheader: 'Testing modular block compilation.',
      blocks: ['BAN-01', 'HDR-01', 'HERO-01', 'CPN-01', 'PROD-03', 'BRND-02', 'REV-01', 'CTA-03', 'FTR-01']
    },
    {},
    { manifest: loadManifest() }
  );
  const result = auditEmailHtml(sample.fullHtml, { label: 'sample-email.html', mode: 'eds' });
  assert.equal(result.ok, true, formatMarkdown(result));
  assert.ok(result.stats.manualChecks >= 20);
});

test('HTML at or over 102 KB is a blocker and reports exact size', () => {
  const base = readFixture('pass-production.html');
  const pad = '<!-- ' + 'x'.repeat(GMAIL_CLIP_BYTES) + ' -->';
  const html = base + pad;
  const result = auditEmailHtml(html, { label: 'oversize.html', mode: 'production' });
  assert.equal(result.ok, false);
  const size = findingsBy(result, 'QA-SIZE', 'Blocker');
  assert.equal(size.length, 1);
  assert.match(size[0].message, /102 KB/);
  assert.ok(result.stats.bytes >= GMAIL_CLIP_BYTES);
  assert.match(formatMarkdown(result), new RegExp(`${result.stats.kb} KB`));
});

test('bad merge tags, coupon syntax, and unsubscribe typos are blockers', () => {
  const result = auditEmailHtml(readFixture('fail-merge-tags.html'), { label: 'fail-merge-tags.html' });
  assert.equal(result.ok, false);
  const klaviyo = findingsBy(result, 'QA-KLAVIYO', 'Blocker');
  assert.ok(klaviyo.length >= 2, formatMarkdown(result));
  assert.ok(klaviyo.some((f) => /unbalanced|coupon|typo|unsubscribe/i.test(f.message)));
});

test('missing, empty, and placeholder alt text are blockers', () => {
  const result = auditEmailHtml(readFixture('fail-alt.html'), { label: 'fail-alt.html' });
  assert.equal(result.ok, false);
  const alts = findingsBy(result, 'QA-ALT', 'Blocker');
  assert.ok(alts.length >= 3, formatMarkdown(result));
});

test('Outlook failures include missing MSO, flexbox, wrapped tables, and image width', () => {
  const result = auditEmailHtml(readFixture('fail-outlook.html'), { label: 'fail-outlook.html' });
  assert.equal(result.ok, false);
  const outlook = findingsBy(result, 'QA-OUTLOOK', 'Blocker');
  assert.ok(outlook.some((f) => /MSO/i.test(f.message)));
  assert.ok(outlook.some((f) => /Flexbox|grid/i.test(f.message)));
  assert.ok(outlook.some((f) => /wraps a <table>/i.test(f.message)));
  assert.ok(outlook.some((f) => /width/i.test(f.message)));
});

test('placeholder, empty, mailto, and tel links plus unclosed tags are blockers', () => {
  const result = auditEmailHtml(readFixture('fail-links.html'), { label: 'fail-links.html' });
  assert.equal(result.ok, false);
  const links = findingsBy(result, 'QA-LINK', 'Blocker');
  assert.ok(links.some((f) => /#/.test(f.message) || /Placeholder or unsafe href/.test(f.message)));
  assert.ok(links.some((f) => /empty href/i.test(f.message)));
  assert.ok(links.some((f) => /mailto/i.test(f.message)));
  assert.ok(links.some((f) => /tel/i.test(f.message)));
  assert.ok(links.some((f) => /Unclosed|Mismatched/i.test(f.message)));
});

test('nested unsubscribe tags inside an anchor are blockers', () => {
  const result = auditEmailHtml(readFixture('fail-nested-unsubscribe.html'), { label: 'fail-nested-unsubscribe.html' });
  assert.equal(result.ok, false);
  assert.ok(findingsBy(result, 'QA-KLAVIYO', 'Blocker').some((f) => /Nested <a>/i.test(f.message)));
});

test('JSON-serializable findings use the standard category format', () => {
  const result = auditEmailHtml(readFixture('fail-alt.html'), { label: 'fail-alt.html' });
  const finding = result.findings.find((f) => f.category === 'QA-ALT');
  assert.ok(finding);
  for (const key of ['id', 'category', 'categoryName', 'severity', 'message', 'location', 'snippet', 'remediation']) {
    assert.ok(key in finding);
  }
  assert.equal(finding.categoryName, 'Alt text');
});
