# Email Design System — Copy-Paste Prompt Cookbook

High-signal prompts for **Claude Code**, **Cursor**, **Codex**, and **Antigravity** once you have installed `email-design-system`:

```bash
npx skills add heywillevans/email-design-system
```

Every prompt below composes clean, inbox-safe **Klaviyo Hybrid (`USER_DRAGGABLE`)** templates plus **1:1 Universal Content blocks** from the 100 modular blocks — styled with your own Brand DNA.

---

## 1. Style From Your Website URL (2 Minutes)

Use this first on any new store. It extracts your visual system, voice rules, and merchandising proof into reusable `./tokens.json` and `./brand-dna.md` files.

```text
Use the email-design-system skill to style our emails to https://YOURSTORE.com
(inspect the homepage, 2 best-seller product pages, and the About/FAQ page).

1. Create ./tokens.json matching the skill's tokens/default-tokens.json schema with
   our exact hex palette, display & body font stacks (+ email-safe fallbacks),
   button/card border-radius (0px, 4px, 6px, or 999px), light/dark logo URLs, and footer links.
2. Check that all foreground/background color pairs have crisp readable contrast
   with lint-email.mjs --tokens ./tokens.json.
3. Create ./brand-dna.md matching tokens/brand-dna.template.md with our positioning,
   voice rules, forbidden clichés, top 3 SKUs (real URLs & image URLs), USPs,
   social proof stats, and default welcome offer.
4. Build a quick Welcome #1 preview by picking 7–8 blocks from blocks/manifest.json
   with ./tokens.json and run lint-email.mjs to confirm 0 errors.
```

---

## 2. Match Your Meta Ad Library & Static Ads

Already have winning Meta static ads or landing pages? Match your email creative directly to your highest-ROAS acquisition hooks so post-click scent stays 100% consistent.

```text
Use the email-design-system skill. I'm sharing URLs / screenshots of our top-performing
Meta Ad Library static ads and landing page:
- Ad / LP references: [PASTE URLS OR ATTACH SCREENSHOTS]

1. Extract the visual hierarchy (background tones, primary CTA color, badge/pill style,
   typography contrast, and sharp vs. rounded corners) into ./tokens.json and verify
   contrast with lint-email.mjs --tokens ./tokens.json.
2. Capture the winning hook angles, objection handlers, and proof points in ./brand-dna.md.
3. Build a matching Welcome #1 email using exact block IDs from blocks/manifest.json
   (e.g., BAN-01, HDR-01, HERO-01, CPN-01, PROD-03, BRND-01, BRND-02, FTR-01), tailoring
   the copy so the email mirrors our top Meta ad angle while staying within each block's
   slot word-count limits.
4. Compile to ./output/welcome-ad-matched.html, verify with lint-email.mjs, then run
   qa-audit.mjs and fix every Blocker before Klaviyo export.
```

---

## 3. Pull Winning Past Emails via Klaviyo MCP

Connected to Klaviyo via MCP? Audit what already prints revenue in the account and upgrade the winners into modular, drag-and-drop editable EDS templates.

```text
Use Klaviyo MCP together with the email-design-system skill.

1. Pull our top 5 highest-revenue campaigns and top 3 performing flow emails from the
   last 90 days (include open rate, click rate, placed-order revenue, subject lines,
   and offer structures).
2. Summarize what converts best for our list (tone, offer framing, hero structure,
   proof types, and SKU merchandising) and save those patterns into ./brand-dna.md.
3. Map our #1 winning campaign structure onto exact block IDs from blocks/manifest.json
   (no custom ad-hoc HTML tables), compile it with ./tokens.json to
   ./output/winning-template-v2.html + ./output/universal-blocks/, and run lint-email.mjs.
4. Keep every text and image region Klaviyo USER_DRAGGABLE so our retention team can
   duplicate and edit future sends directly inside Klaviyo without touching code.
```

---

## 4. Style From Figma via Figma MCP

Have a Figma brand kit or email style guide? Pull exact design tokens directly from Figma into `tokens.json` so every modular block inherits your designer's system.

```text
Use Figma MCP together with the email-design-system skill on this Figma file:
- Figma URL: [PASTE FIGMA STYLE GUIDE OR EMAIL BOARD URL]

1. Inspect the color variables, typography styles, border radii, button styles, and
   light/dark logos in the Figma file.
2. Map them cleanly into ./tokens.json (matching tokens/default-tokens.json, with
   email-safe fallback fonts and clean button/card radii) and write visual/copy rules
   into ./brand-dna.md.
3. Verify contrast with lint-email.mjs --tokens ./tokens.json.
4. Compose a sample launch email from blocks/manifest.json using ./tokens.json, render
   desktop/mobile/dark PNG previews with render-preview.mjs, and verify visual alignment.
```

---

## 5. Compose Any Campaign or Flow From the 100 Modular Blocks

### 5A. Single Campaign / Flash Sale / Product Launch
```text
Use the email-design-system skill with ./tokens.json and ./brand-dna.md.

Build a [Flash Sale / Product Launch / Restock] campaign for:
- Offer / Angle: [e.g., 25% off sitewide + free travel pouch at $100+, ends Sunday 11:59 PM]
- Featured SKUs (name, price, URL, image URL):
  1. [SKU 1]
  2. [SKU 2]
  3. [SKU 3]

Pick 6–9 exact block IDs from blocks/manifest.json (alternating light, muted, and dark
surfaces for rhythm). Respect every slot's max_words limit, keep total HTML well under
85 KB (Gmail clips at 102 KB), compile to ./output/campaign.html + ./output/universal-blocks/,
and verify with lint-email.mjs.
```

### 5B. Core Klaviyo Lifecycle Flows Sprint
```text
Use the email-design-system skill with ./tokens.json and ./brand-dna.md to build our
core Klaviyo lifecycle emails from the 100 blocks in blocks/manifest.json:

1. Welcome #1 (brand intro, offer, best sellers, us vs. them)
2. Abandoned Checkout (DYN-01 dynamic cart + social proof + guarantee)
3. Browse Abandonment (DYN-02 viewed product + comparison + FAQ)
4. Post-Purchase Order & Shipping (DYN-04 order summary + DYN-06 shipping tracker)
5. Replenishment / Subscription (DYN-05 reorder or SUB-01 upcoming refill)
6. Churn Winback (SUB-03 reactivation + offer + preference/opt-down)

For each email:
- Save a clean ./emails/<flow>.json config with our brand voice and real product URLs/images
  (preserving all Klaviyo dynamic tags like {{ event.extra.checkout_url }}, {{ event.Name }},
  and {% coupon_code %}).
- Compile to ./output/flows/<flow>.html and export shared blocks to ./output/universal-blocks/.
- Lint every file with lint-email.mjs, run qa-audit.mjs, and report a summary table
  (file, blocks, exact KB, QA PASS/FAIL, Blocker count).
```

### 5C. Pre-Send Dark Mode, Outlook, 102 KB & FlowCandy QA Audit
```text
Run lint-email.mjs and qa-audit.mjs on every HTML file in ./output/ and check:
1. Log the exact HTML KB from qa-audit.mjs. Fail at/over 102 KB; warn from 90 KB.
2. Production HTML has real brand URLs and Klaviyo CDN images — no foundation placeholders.
3. All Klaviyo dynamic variables, coupon tags, and {% unsubscribe_link %} compliance links
   are intact and never nested inside duplicate <a> tags.
4. Dark mode, Outlook, contrast, alt text, and link checks have zero Blockers.
5. Render desktop, mobile, and dark-mode previews with render-preview.mjs.
6. Complete Manual Checks: from name/address, subject, preview text, approved design
   parity, mobile preview, live coupon/feed test, UTMs, Smart Sending, segment,
   and Email on Acid / Outlook. Log finding IDs in ClickUp.
```

---

## 6. For Klaviyo Agencies (Multi-Client Architecture)

Running retention for 5–50 DTC clients? Keep one shared EDS skill and isolate every client's Brand DNA, email configs, and compiled HTML under `brands/<client-slug>/`:

```text
agency-email-workspace/
├── brands/
│   ├── client-alpha/
│   │   ├── brand-dna.md          # Voice, offers, top SKUs, Klaviyo notes
│   │   ├── tokens.json           # Client colors, fonts, logos, radii
│   │   ├── emails/               # Client email config JSONs
│   │   └── output/               # Compiled Hybrid HTML + universal-blocks/
│   ├── client-beta/
│   │   ├── brand-dna.md
│   │   ├── tokens.json
│   │   ├── emails/
│   │   └── output/
│   └── client-gamma/
│       └── ...
```

### Build & Lint Any Client in One Line
```bash
CLIENT="client-alpha"
node <SKILL_DIR>/scripts/build-email.mjs \
  --config "brands/$CLIENT/emails/abandoned-checkout.json" \
  --tokens "brands/$CLIENT/tokens.json" \
  --out "brands/$CLIENT/output/abandoned-checkout.html" \
  --universal-dir "brands/$CLIENT/output/universal-blocks/"

node <SKILL_DIR>/scripts/lint-email.mjs \
  "brands/$CLIENT/output/abandoned-checkout.html" \
  --tokens "brands/$CLIENT/tokens.json"

node <SKILL_DIR>/scripts/qa-audit.mjs \
  "brands/$CLIENT/output/abandoned-checkout.html" \
  --tokens "brands/$CLIENT/tokens.json"
```

### Safe Per-Client Klaviyo API Push
Scope `KLAVIYO_API_KEY` inline per command (never store client private keys in git or global shell history):

```bash
KLAVIYO_API_KEY="pk_client_private_key" \
  node <SKILL_DIR>/scripts/push-klaviyo.mjs \
    "brands/$CLIENT/output/abandoned-checkout.html" \
    --mode hybrid \
    --name "EDS | Abandoned Checkout"

KLAVIYO_API_KEY="pk_client_private_key" \
  node <SKILL_DIR>/scripts/push-klaviyo.mjs \
    "brands/$CLIENT/output/universal-blocks/" \
    --mode universal
```

### Agency New-Client Setup Prompt (< 10 Minutes per New Retainer)
```text
Style email-design-system to a new agency client:
- Client slug: [client-slug]
- Store URL: https://[client-domain].com
- Optional references: [Figma URL / Meta Ad Library URL / Klaviyo MCP]

Create brands/[client-slug]/tokens.json and brands/[client-slug]/brand-dna.md,
build Welcome #1, Abandoned Checkout, and Post-Purchase configs in
brands/[client-slug]/emails/ using exact block IDs from blocks/manifest.json,
compile all three into brands/[client-slug]/output/ (plus universal-blocks/),
and verify every file with lint-email.mjs.
```
