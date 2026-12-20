# Klaviyo Hybrid (`USER_DRAGGABLE`) & Universal Content Spec

This guide documents the exact technical patterns used across `heywillevans/email-design-system` so every generated email opens cleanly inside **Klaviyo's drag-and-drop editor** without breaking Outlook or dark mode.

---

## 1. How Klaviyo Templates Work (`SYSTEM_DRAGGABLE` vs `USER_DRAGGABLE`)

> **Preferred for Klaviyo API pushes:** As of Klaviyo API revision `2026-10-15`, Klaviyo natively supports creating **`SYSTEM_DRAGGABLE`** visual drag-and-drop templates and **`content_type: "section"`** Universal Content via API! See [`klaviyo-native-drag-and-drop-spec.md`](./klaviyo-native-drag-and-drop-spec.md) for the native drag-and-drop spec.

Klaviyo supports three template `editor_type` values in its Templates API (`POST /api/templates/`):
- **`SYSTEM_DRAGGABLE` (Native Drag-and-Drop — Preferred for API Push)** — Native JSON `definition` (`body.sections` + 8 `styles`) that opens **directly in Klaviyo's Visual Drag-and-Drop Editor** from *Content → Templates*.
- **`USER_DRAGGABLE` (Hybrid HTML — Manual Import / Legacy)** — Custom email-safe HTML structure containing designated **drag-and-drop regions** (`data-klaviyo-region="true"`) and **editable blocks** (`klaviyo-block`). Note: opening a `USER_DRAGGABLE` template directly from *Content → Templates* opens in Klaviyo's split HTML code editor; drag-and-drop activates once selected inside a Campaign or Flow.
- **`CODE`** — Pure custom HTML (marketers cannot drag-and-drop or visually edit).

*(Note on HTML Universal Content: when pushing raw `type: "html"` blocks to `POST /api/template-universal-content/`, Klaviyo requires `display_options: { show_on: "all" }` inside `definition.data`, handled automatically by `scripts/push-klaviyo.mjs --mode universal`.)*

### Required Region Markup
Every editable section must sit directly on a `<td>` inside a `<tr>` with an explicit pixel width matching its container:

```html
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
  <tr>
    <td align="center" data-klaviyo-region="true" data-klaviyo-region-width-pixels="600" style="padding: 24px 32px;">
      <div class="klaviyo-block klaviyo-text-block">
        <h2 style="margin: 0 0 12px 0; font-family: Georgia, serif; font-size: 26px; line-height: 1.2; color: #141414;">
          Editable Headline
        </h2>
        <p style="margin: 0; font-family: Arial, sans-serif; font-size: 16px; line-height: 1.6; color: #4a4a4a;">
          Marketers can click right here in Klaviyo to edit copy without touching HTML.
        </p>
      </div>
    </td>
  </tr>
</table>
```

### Supported Editable Block Wrappers
- **Text Block:** `<div class="klaviyo-block klaviyo-text-block">...</div>`
- **Image Block:** `<div class="klaviyo-block klaviyo-image-block">...</div>` (always use for swappable product/hero/avatar images so Klaviyo exposes its click-to-swap image picker)
- **Drop-Zone Region:** Any `<td data-klaviyo-region="true" data-klaviyo-region-width-pixels="600">` also lets marketers drag native Klaviyo blocks (Buttons, Spacers, Product Feeds, Universal Content) directly above or below inside the region.

---

## 2. Universal Content Blocks (1:1 Naming Convention)

Each individual block (`HDR-01.html`, `HERO-01.html`, `PROD-02.html`, `FTR-01.html`, etc.) can be exported and uploaded to Klaviyo's **Universal Content** library (`POST /api/template-universal-content/`).

- **1:1 Naming Rule:** Repo block ID `PROD-02` → Klaviyo Universal Content name `EDS | PROD-02 — 2-Column Product Grid` (matching `klaviyo_name` in `blocks/manifest.json` and enforced automatically by `scripts/push-klaviyo.mjs --mode universal`).
- Marketers can drag any saved Universal Content block straight into any `data-klaviyo-region` zone, or reference a saved block programmatically via `<div data-klaviyo-universal-block="BLOCK_ID">&nbsp;</div>`.
- **Full Template vs. Universal Content:** Full compiled emails (wrapped in `_shell.html`) go to *Klaviyo → Content → Templates → Import* (`POST /api/templates/`); individual block snippets (`--universal-dir`) go to *Universal Content* (`POST /api/template-universal-content/`).

---

## 3. Surviving Real Email Clients (Outlook, Gmail, Dark Mode)

### Outlook Windows (Microsoft Word Engine)
- **Layout:** Nested `<table>` with `role="presentation" cellpadding="0" cellspacing="0" border="0"`. Never use `display: flex`, `display: grid`, or inline `float: right`.
- **Multi-column grids:** Use clean presentation `<tr>` + `<td>` columns with `.stack-col { display: block !important; width: 100% !important; }` for mobile stacking (or ghost-table wrappers around `inline-block` `<table>` elements — never interleave `<!--[if mso]></td><td><![endif]-->` between real `<td>` cells inside the same `<tr>`).
- **Buttons & links:** Never wrap a `<table>` directly inside an `<a>` tag (Outlook strips links around block tables); place `<a>` inside the `<td>` with MSO-safe padding (`mso-text-raise` / explicit table-cell background + border padding).
- **No CSS `background-image` dependencies:** Avoid relying on CSS background images behind live text unless wrapped in VML; prefer clean solid/tinted section bands + foreground images so Hybrid blocks render identically everywhere.

### Dark Mode Defense (Apple Mail, Gmail iOS, Outlook)
1. Declare `<meta name="color-scheme" content="light dark">` and `<meta name="supported-color-schemes" content="light dark">` in `<head>`.
2. Always set explicit `bgcolor` attributes AND inline `background-color` on outer wrapper and section tables so Hybrid wrappers and Klaviyo `.klaviyo-block` interiors don't invert inconsistently.
3. Include both `@media (prefers-color-scheme: dark)` and Outlook `[data-ogsc]` / `[data-ogsb]` dark-mode selectors using `_shell.html`'s utility classes: `.dm-canvas`, `.dm-surface`, `.dm-muted`, `.dm-card`, `.dm-border`, `.dm-text`, `.dm-sub`, `.dm-btn`, `.dm-btn-outline`, `.light-only`, and `.dark-only`.
4. Never ship a dark transparent PNG logo without either a dark-mode swap (`ATOM-LOGO` / `brand.logo_light_url` + `brand.logo_dark_url`) or a light badge/stroke.

### Klaviyo Inline-Style Overwrite Defense
When marketers edit copy inside a `klaviyo-text-block`, Klaviyo may rewrite inline `<p>` / `<span>` attributes. Keep typography defaults clean, standard, and directly inlined on headings/paragraphs rather than relying on deeply nested descendant CSS selectors.

---

## 4. Common Klaviyo Dynamic Variables Used in Blocks

| Use Case | Klaviyo Syntax |
| :--- | :--- |
| First Name Fallback | `{{ first_name\|default:'there' }}` |
| Dynamic Unique Coupon | `{% coupon_code 'WELCOME15' %}` |
| Abandoned Cart / Checkout Loop | `{% for item in event.extra.line_items %}...{% endfor %}` |
| Browse Abandonment Product | `{{ event.Name }}`, `{{ event.Price }}`, `{{ event.ImageURL }}`, `{{ event.URL }}` |
| Back-in-Stock / Price Drop | `{{ event.ProductName }}`, `{{ event.Price }}`, `{{ event.ImageURL }}`, `{{ event.URL }}` |
| Loyalty / Store Credit | `{{ person\|lookup:'loyalty_points'\|default:'0' }}` / `{{ person\|lookup:'store_credit'\|default:'$0' }}` |
| 1-Click Zero-Party Poll | `{% update_property_link 'skin_goal' 'hydration' 'https://yourstore.com/collections/hydration' %}` |
| Required Footer Compliance | `<a href="{% unsubscribe_link %}">Unsubscribe</a>`, `<a href="{% manage_preferences_link %}">Manage Preferences</a>`, `{{ organization.name }}`, `{{ organization.full_address }}` *(never nest `{% unsubscribe '...' %}` inside an `<a>` tag)* |

---

## 5. FlowCandy Production QA

After compiling Hybrid HTML, run `scripts/qa-audit.mjs` before Klaviyo import/push. Production emails must use real brand URLs and Klaviyo CDN assets, stay under Gmail's 102 KB clip limit, and pass dark-mode, Outlook, contrast, alt-text, link, and merge-tag checks. Hybrid `push-klaviyo.mjs --mode hybrid` runs the auditor automatically. See [`email-qa-auditor.md`](./email-qa-auditor.md) and [`flowcandy-qa-checklists.md`](./flowcandy-qa-checklists.md).
