# Email QA Auditor

FlowCandy production QA for emails built with this Email Design System. Run the auditor on compiled HTML **before** Klaviyo import/push and again after any code fix.

The auditor covers automated HTML checks. Pre-send Klaviyo and PM items that cannot be proven from markup are always listed as **Manual Check**.

See also [`flowcandy-qa-checklists.md`](./flowcandy-qa-checklists.md).

---

## Run the auditor

```bash
# Production / FlowCandy mode (default): placeholder URLs and foundation assets are Blockers
node <SKILL_DIR>/scripts/qa-audit.mjs ./output/email.html --tokens ./tokens.json

# EDS foundation mode: default yourstore.example URLs and gallery placeholders are Warnings
node <SKILL_DIR>/scripts/qa-audit.mjs ./output/email.html --mode eds

# Machine-readable report
node <SKILL_DIR>/scripts/qa-audit.mjs ./output/email.html --json --out ./output/qa-report.json

# Markdown report file
node <SKILL_DIR>/scripts/qa-audit.mjs ./output/email.html --md --out ./output/qa-report.md
```

Exit code `1` means one or more **Blocker** findings. Warnings do not fail the process.

`push-klaviyo.mjs --mode hybrid` runs this auditor automatically and refuses the push when Blockers remain, unless `--force` is passed. Use `--qa-mode eds` only for foundation/demo HTML.

---

## Gmail 102 KB logging

The auditor reports:

- exact UTF-8 **bytes**
- **KB** as `bytes / 1024` to 2 decimal places

Log that exact KB value in ClickUp. Thresholds:

| Size | Severity |
| :--- | :--- |
| `< 90 KB` | Pass |
| `≥ 90 KB` and `< 102 KB` | Warning |
| `≥ 102 KB` (`102 * 1024` bytes) | Blocker — Gmail clips the email and can hide the footer |

---

## Standard finding format

Every finding uses the same fields so ClickUp notes and reports stay consistent:

| Field | Meaning |
| :--- | :--- |
| `id` | Stable code such as `QA-ALT-001` |
| `category` | Category code (`QA-SIZE`, `QA-DARK`, …) |
| `categoryName` | Human-readable category |
| `severity` | `Blocker`, `Warning`, or `Manual Check` |
| `message` | What failed |
| `location` | Tag index, head/style/footer, or role |
| `snippet` | Short HTML excerpt |
| `remediation` | How to fix it |

### Categories

| Code | Name | Automated? |
| :--- | :--- | :--- |
| `QA-SIZE` | Gmail 102 KB clipping | Yes |
| `QA-DARK` | Dark mode | Yes |
| `QA-OUTLOOK` | Outlook rendering | Yes |
| `QA-CONTRAST` | WCAG contrast | Yes, where colors are static |
| `QA-ALT` | Alt text | Yes |
| `QA-LINK` | Links and HTML validity | Yes |
| `QA-KLAVIYO` | Merge tags and dynamic content | Yes |
| `QA-ASSET` | Assets, placeholders, hosted images | Yes |
| `QA-MOBILE` | Mobile responsiveness | Yes |
| `QA-MANUAL` | Pre-send Klaviyo / PM checks | Manual Check only |

### Severities

- **Blocker** — do not push or send until fixed
- **Warning** — fix when possible; document if accepted
- **Manual Check** — complete in Klaviyo, Email on Acid, or ClickUp

---

## Automated coverage

### Dark mode (`QA-DARK`)
- `color-scheme` and `supported-color-schemes` meta tags
- `:root { color-scheme }`
- `@media (prefers-color-scheme: dark)`
- Outlook.com `[data-ogsc]` / `[data-ogsb]`
- Light logo without a dark-mode swap

### Outlook (`QA-OUTLOOK`)
- MSO conditional comments
- Table-based layout and `role="presentation"`
- Explicit image `width` (Blocker) and `height` (Warning)
- No flex/grid, absolute/fixed positioning, or inline `float: right`
- Email-safe font fallbacks
- Outlook-safe buttons (MSO padding/text-raise or VML)
- No `<a>` wrapping `<table>`

### Contrast (`QA-CONTRAST`)
- WCAG checks on statically determinable text and CTA foreground/background pairs
- Optional `--tokens` contrast pairs from Brand DNA

### Alt text (`QA-ALT`)
- Missing, empty, or placeholder alt on content images
- `alt=""` allowed only for decorative/spacer/tracking images

### Links and HTML (`QA-LINK`)
- Empty, `#`, `javascript:`, malformed `mailto:` / `tel:` / `sms:`
- Unclosed or mismatched tags
- Placeholder / foundation URLs
- UTM presence warnings (Klaviyo campaign UTM setting remains Manual Check)

### Klaviyo tags (`QA-KLAVIYO`)
- Balanced `{{ ... }}` and `{% ... %}`
- Common typos
- Unsubscribe + manage-preferences + organization address
- `{% coupon_code 'NAME' %}` syntax and static vs dynamic coupon hints
- Catalog feed syntax (`feeds.FeedName.0.field`)

### Assets and mobile (`QA-ASSET`, `QA-MOBILE`)
- Relative or placeholder image `src`
- Viewport, 600px container, mobile media query

---

## Recommended FlowCandy sequence

1. Compile with `build-email.mjs` and note the printed KB size.
2. Run `lint-email.mjs` for EDS structural checks.
3. Run `qa-audit.mjs` in production mode after real brand URLs and Klaviyo CDN assets are in place.
4. Fix every Blocker. Re-run until `PASS`.
5. Push/import to Klaviyo.
6. Complete every Manual Check: from name/address, subject, preview text, copy/grammar, approved design parity, mobile preview, live coupon/feed test, UTMs, Smart Sending, segment, Email on Acid / Outlook.
7. Log exact KB, Blocker/Warning counts, and Manual Check status in ClickUp.
