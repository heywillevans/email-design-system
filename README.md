<div align="center">

<h1>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/hero-dark.png">
    <img alt="Email Design System — 100 modular Klaviyo drag-and-drop email blocks ready for your own Brand DNA" src="docs/assets/hero-light.png" width="960">
  </picture>
</h1>

**Open-source Email Design System & agent skill that builds Klaviyo drag-and-drop emails tailored exactly to your brand — for Antigravity, Claude Code, Codex, Gemini, Cursor, and Grok.<br>100 modular black-and-white blocks. Style to your own brand. Zero AI slop.**

[![GitHub stars](https://img.shields.io/github/stars/heywillevans/email-design-system?style=flat-square&color=111111)](https://github.com/heywillevans/email-design-system/stargazers)
[![Modular Blocks](https://img.shields.io/badge/blocks-100%20modular%20blocks-111111?style=flat-square)](#100-modular-blocks-across-16-categories)
[![skills.sh](https://img.shields.io/badge/skills.sh-heywillevans%2Femail--design--system-111111?style=flat-square)](https://skills.sh/heywillevans/email-design-system)
[![Klaviyo Hybrid](https://img.shields.io/badge/Klaviyo-USER__DRAGGABLE-E1087E?style=flat-square)](skills/email-design-system/references/klaviyo-hybrid-spec.md)
[![MIT license](https://img.shields.io/badge/license-MIT-555555?style=flat-square)](LICENSE)

**[Live Block Gallery](https://heywillevans.github.io/email-design-system/) · [Prompt Cookbook](PROMPTS.md) · [Changelog](CHANGELOG.md)**

[Why EDS](#why-email-design-system) · [Install](#install) · [Style to Your Own Brand](#style-to-your-own-brand) · [Klaviyo Export](#klaviyo-drag-and-drop-export) · [All 100 Blocks](#100-modular-blocks-across-16-categories)

<br>

```bash
npx skills add heywillevans/email-design-system
```

<br>

<img src="docs/assets/demo.gif" alt="15-second workflow: style 100 modular B&amp;W blocks to your own brand from a URL and edit natively in Klaviyo's drag-and-drop editor" width="880" />

</div>

<br>

## Why Email Design System?

Most AI-generated emails fail in production for the same five reasons: they lock you into raw HTML (no drag-and-drop edits), look like generic walls of slop, vanish in Dark Mode, collapse in Outlook Windows, and bloat past Gmail's **102 KB** clip ceiling (cutting off your unsubscribe footer).

<div align="center">
  <img src="docs/assets/ai-vs-eds.png" alt="Before and After: Raw locked AI HTML email clipped at 118 KB vs. Email Design System styled to your exact brand inside Klaviyo drag-and-drop at 24.8 KB" width="900" />
</div>

<br>

**Email Design System** gives your AI agent the exact modular Lego-brick architecture **[FlowCandy](https://flowcandy.com)** has built for hundreds of DTC brands — benchmarked across **70+ category leaders** in Supplements, Skincare, Apparel, Wearables, and Carry.

### EDS vs. Alternatives

| Capability | **Email Design System** | React Email / MJML | Stripo / Beefree | Raw AI Prompts |
| :--- | :---: | :---: | :---: | :---: |
| **Native Klaviyo `USER_DRAGGABLE` editability** | **Yes (1st-class)** | No (locked HTML) | Partial export | No (locked HTML) |
| **1:1 Klaviyo Universal Content blocks** | **Yes (100 blocks)** | Manual | Manual | No |
| **AI Agent Skill (`npx skills add`)** | **Yes (URL → Brand DNA)** | Code-first only | GUI-only | Ad-hoc / inconsistent |
| **Dark Mode, Outlook MSO & 102 KB linted** | **Yes (`npm test`)** | Manual QA | Varies | Frequently breaks |
| **DTC Klaviyo dynamic tags built in** | **Yes (Cart, Sub, Reviews)** | Build from scratch | Generic templates | Hallucinates tags |
| **Price & License** | **Free · MIT** | Free · MIT | Paid SaaS | Token cost |

<div align="center">
  <br>
  <img src="docs/assets/workflow-strip.png" alt="3-step workflow: start with 100 clean black-and-white blocks, layer your own Brand DNA, and edit natively inside Klaviyo's drag-and-drop editor" width="900" />
</div>

---

## Install

Works with any agent host supporting [Agent Skills](https://skills.sh/heywillevans/email-design-system) — including **Antigravity**, **Claude Code**, **Codex**, **Gemini**, **Cursor**, **Grok**, **Windsurf**, and **GitHub Copilot**:

```bash
npx skills add heywillevans/email-design-system
```

| Harness | How to use |
| :--- | :--- |
| **Universal (`skills.sh`)** | `npx skills add heywillevans/email-design-system` |
| **Claude Code Plugin** | `/plugin marketplace add heywillevans/email-design-system` → `/plugin install email-design-system@heywillevans-email-design-system` |
| **No CLI / Marketers** | Open the **[Live Block Gallery](https://heywillevans.github.io/email-design-system/)** and click **Copy Klaviyo HTML** on any block |

### Ask Your Agent in Plain Words

- *"Style email-design-system to https://yoursite.com"*
- *"Make me a promotional email with a live countdown bar, 3-SKU comparison matrix, Subscribe-vs-One-Time offer, and footer."*
- *"Create an Abandoned Cart email with Klaviyo dynamic cart line items, an HSA/FSA + 0% APR strip, a 5-star review card, and a 30-day guarantee."*
- *"Build our Upcoming Subscription Refill email with 1-click Swap / Skip / Add-On actions, a VIP tier progress bar, and an FDA compliance footer."*
- *"Build a Post-Purchase Review Request email with a 1-click 5-star rating block, care & maintenance card, and referral callout."*

---

## Style to Your Own Brand

Out of the box, all 100 blocks ship in clean **black and white** so they never look like someone else's template. Layer your own brand on top once and every email you build inherits your exact colors, fonts, button radius, logos, and voice automatically.

### The 2-Minute Flow

> **You:** *"Style email-design-system to https://yoursite.com"*
>
> **Agent:**
> 1. Inspects your homepage, best-seller product pages, and About/FAQ pages
> 2. Extracts your color palette, display/body fonts + email-safe fallbacks, button radius, light/dark logos, and voice rules
> 3. Saves reusable `brand-dna.md` and `tokens.json` — every block you compile afterward is tailored exactly to your brand

Want even tighter brand fidelity? Grab our copy-paste workflows in **[PROMPTS.md](PROMPTS.md)** (and [`references/brand-rules-and-dna.md`](skills/email-design-system/references/brand-rules-and-dna.md)):
- **Meta Ad Library Sync** — feed screenshots or links of your highest-ROAS static ads so email creative matches your acquisition hooks.
- **Klaviyo MCP Past-Winner Extraction** — pull your top-converting historical sends via Klaviyo MCP and rebuild them into modular drag-and-drop templates.
- **Figma MCP Brand Sync** — point the agent at your Figma brand book or email frames for exact spacing, type scales, and hex codes.

### For Klaviyo Agencies (Multi-Client Setup)

Running retention for 5–50 DTC clients? Keep one shared EDS engine and isolate every client's Brand DNA and compiled HTML under `brands/<client-slug>/`:

```text
agency-workspace/
└── brands/
    ├── client-one/
    │   ├── brand-dna.md         # Client voice, offers, top SKUs
    │   ├── tokens.json          # Client palette, fonts, logos, radii
    │   └── output/              # Compiled Hybrid HTML + universal-blocks/
    └── client-two/
        └── ...
```

Build and push per client with inline scoped API keys (never stored in git) — see the full multi-client agency setup in **[PROMPTS.md](PROMPTS.md)**.

---

## Klaviyo Drag-and-Drop Export

Every compiled email is engineered so non-technical marketers can edit visually inside **Klaviyo** without going back to AI or a developer:

- **Hybrid Drag-and-Drop Templates (`USER_DRAGGABLE`):** Uses `data-klaviyo-region="true"` drop zones and `.klaviyo-text-block` / `.klaviyo-image-block` wrappers so your team can click-edit headlines, copy, CTAs, and swap product photos right inside Klaviyo.
- **1:1 Universal Content Blocks:** Export each block individually (`HDR-01.html`, `HERO-01.html`, `SUB-01.html`, `DYN-05.html`) so saved Universal Content inside Klaviyo stays modular and reusable across campaigns and flows.

### Compose, Lint & Push Locally

```bash
# Build any combination of blocks into a Klaviyo Hybrid template + Universal Content blocks
node skills/email-design-system/scripts/build-email.mjs \
  --blocks BAN-04,HDR-01,HERO-01,PROD-07,REV-05,FTR-04,FTR-01 \
  --title "Your Email Subject" \
  --tokens ./tokens.json \
  --out ./output/email.html \
  --universal-dir ./output/universal-blocks/

# Verify 102 KB ceiling, contrast, dark mode, Outlook MSO & Klaviyo tags
node skills/email-design-system/scripts/lint-email.mjs ./output/email.html

# FlowCandy Email QA Auditor (Markdown report + ClickUp-ready KB size)
# Use --mode eds while the file still has foundation placeholder URLs/images.
node skills/email-design-system/scripts/qa-audit.mjs ./output/email.html --mode eds
node skills/email-design-system/scripts/qa-audit.mjs ./output/email.html --json --out ./output/qa-report.json

# Optional: push directly to Klaviyo via API (add --dry-run to preview first)
# Hybrid push runs the QA auditor and refuses Blockers unless --force is passed.
KLAVIYO_API_KEY=pk_... node skills/email-design-system/scripts/push-klaviyo.mjs ./output/email.html --mode hybrid --name "EDS | Promo Email"
KLAVIYO_API_KEY=pk_... node skills/email-design-system/scripts/push-klaviyo.mjs ./output/universal-blocks/ --mode universal
```

Or upload `./output/email.html` directly in **Klaviyo → Content → Templates → Import**.

### Email QA Auditor

Before send, run the FlowCandy QA auditor. It reports findings as `Blocker` / `Warning` / `Manual Check` with stable category codes (`QA-SIZE`, `QA-DARK`, `QA-OUTLOOK`, `QA-CONTRAST`, `QA-ALT`, `QA-LINK`, `QA-KLAVIYO`, `QA-ASSET`, `QA-MOBILE`, `QA-MANUAL`) and the exact HTML KB for ClickUp logging. Automated checks cover dark mode, Outlook, Gmail 102 KB clipping, contrast, alt text, links/HTML validity, and Klaviyo merge/coupon/feed tags. Pre-send items such as from name, subject line, preview text, approved design parity, live coupon/feed tests, UTMs, Smart Sending, segment, and Email on Acid stay Manual Checks. See [`references/email-qa-auditor.md`](skills/email-design-system/references/email-qa-auditor.md) and [`references/flowcandy-qa-checklists.md`](skills/email-design-system/references/flowcandy-qa-checklists.md).

---

## 100 Modular Blocks Across 16 Categories

Every major DTC campaign, Klaviyo lifecycle flow, transactional receipt, subscription retention touchpoint, and peak-season promo is covered out of the box (plus 5 atomic primitives: preheader hack, solid + outline bulletproof buttons, eyebrow pill, Outlook spacer, and light/dark logo swap).

| Vertical / Lifecycle Need | Built-In Modular Coverage |
| :--- | :--- |
| **Supplements, Longevity & Hydration** | `SUB-01`, `SUB-02`, `SUB-03` (Sub winback), `DYN-05` (1-click reorder), `RET-09` (90-day timeline), `REV-05` (Medical Board), `TEXT-05` (Spec/Macro panel), `TEXT-07` (AM-to-PM stack), `BRND-04` (NSF/Traceability), `FTR-04` (FDA compliance) |
| **Apparel, Athleisure & Basics** | `CAT-04` (Story-bubble nav), `CTA-06` (Women/Men/Kids split), `PROD-10` (Fit spectrum & model stats), `PROD-06` (Colorway swatches), `BRND-06` (1-for-1 impact counter), `TEXT-08` (Wash/care) |
| **Wearables, Hardware & Carry** | `CTA-05` (HSA/FSA + 0% APR), `RET-12` (Biometric app recap), `PROD-09` (Ecosystem compatibility), `PROD-11` (Custom engraving/monogram), `PROD-07` (Own-SKU matrix) |
| **Peak Promo, Retention & Transactional** | `BAN-04` (Countdown), `BAN-05` (Ticker), `CPN-05` (Mystery reveal), `CPN-06` (Sub vs. One-Time), `CPN-07` (Daily Deal + jump-list), `DYN-04` (Order receipt), `DYN-06` (Shipping tracker), `RET-14` (VIP tier progress), `REV-06` (1-click star review), `CAT-05` (Shop by budget), `PROD-12` (E-Gift Card), `TEXT-09` (Shipping cutoffs) |

Every block uses a **1:1 ID convention** mirroring saved **Klaviyo Universal Content** names, ships in clean black-and-white out of the box, renders cleanly across Desktop (600px), Mobile (375px), Dark Mode, Gmail, Apple Mail, and Outlook, and links straight into the **[Live Block Gallery](https://heywillevans.github.io/email-design-system/)**.

Browse all **100 rendered blocks** below — click any preview to inspect its live Desktop/Mobile/Dark Mode render and copy Klaviyo HTML:

**Jump to category:** [Headers](#headers-4-blocks) · [Banners](#banners-5-blocks) · [Heroes](#heroes-5-blocks) · [Text & Editorial](#text--editorial-9-blocks) · [Product Blocks](#product-blocks-12-blocks) · [Dynamic Product Blocks](#dynamic-product-blocks-6-blocks) · [Klaviyo Product Feeds](#klaviyo-product-feeds-2-blocks) · [Category Blocks](#category-blocks-5-blocks) · [Coupon & Offer Blocks](#coupon--offer-blocks-7-blocks) · [CTA & Conversion](#cta--conversion-6-blocks) · [Brand & Comparison](#brand--comparison-6-blocks) · [Testimonials & Reviews](#testimonials--reviews-6-blocks) · [Social Proof & Retention](#social-proof--retention-15-blocks) · [Subscription & Billing](#subscription--billing-3-blocks) · [Footers & Plain-Text](#footers--plain-text-7-blocks) · [Support & FAQ](#support--faq-2-blocks)

### Headers (4 blocks)

<table>
  <tr>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#HDR-01"><img src="docs/assets/blocks/HDR-01.png" alt="HDR-01 — Minimal Centered Logo Header" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#HDR-02"><img src="docs/assets/blocks/HDR-02.png" alt="HDR-02 — Logo + Navigation Links Header" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#HDR-03"><img src="docs/assets/blocks/HDR-03.png" alt="HDR-03 — Split Logo + Utility CTA Header" width="280" /></a></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top"><code>HDR-01</code> <b>Minimal Centered Logo Header</b><br/><sub>Clean centered brand wordmark/logo with bottom hairline rule. Ideal for welcome, cart, and editorial emails.</sub></td>
    <td width="33.33%" valign="top"><code>HDR-02</code> <b>Logo + Navigation Links Header</b><br/><sub>Centered brand wordmark paired with 4 scannable category links. Great for campaigns and cross-sell flows.</sub></td>
    <td width="33.33%" valign="top"><code>HDR-03</code> <b>Split Logo + Utility CTA Header</b><br/><sub>Left-aligned logo with right-aligned compact utility link (Account, Shop, or Cart). Stacks cleanly on mobile.</sub></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#HDR-04"><img src="docs/assets/blocks/HDR-04.png" alt="HDR-04 — Promo-Pill &amp; Co-Branded Collab Header" width="280" /></a></td>
    <td width="33.33%"></td>
    <td width="33.33%"></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top"><code>HDR-04</code> <b>Promo-Pill &amp; Co-Branded Collab Header</b><br/><sub>Header combining wordmark, scannable nav, and a highlighted right-aligned promo pill or co-branded limited-edition partner lockup.</sub></td>
    <td width="33.33%"></td>
    <td width="33.33%"></td>
  </tr>
</table>


### Banners (5 blocks)

<table>
  <tr>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#BAN-01"><img src="docs/assets/blocks/BAN-01.png" alt="BAN-01 — Free Shipping Threshold Strip" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#BAN-02"><img src="docs/assets/blocks/BAN-02.png" alt="BAN-02 — Urgency Promo Notification Bar" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#BAN-03"><img src="docs/assets/blocks/BAN-03.png" alt="BAN-03 — VIP / Store Credit Alert Bar" width="280" /></a></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top"><code>BAN-01</code> <b>Free Shipping Threshold Strip</b><br/><sub>High-contrast top utility bar communicating free shipping threshold or core store perk.</sub></td>
    <td width="33.33%" valign="top"><code>BAN-02</code> <b>Urgency Promo Notification Bar</b><br/><sub>Accent-colored announcement strip for limited drops, price drops, restocks, and expiring offers.</sub></td>
    <td width="33.33%" valign="top"><code>BAN-03</code> <b>VIP / Store Credit Alert Bar</b><br/><sub>Personalized top bar surfacing dynamic Klaviyo loyalty points or expiring store credit balance.</sub></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#BAN-04"><img src="docs/assets/blocks/BAN-04.png" alt="BAN-04 — Live Countdown Timer Top Bar" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#BAN-05"><img src="docs/assets/blocks/BAN-05.png" alt="BAN-05 — Marquee / Repeating Ticker Divider Strip" width="280" /></a></td>
    <td width="33.33%"></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top"><code>BAN-04</code> <b>Live Countdown Timer Top Bar</b><br/><sub>High-urgency top-of-email countdown bar with structured DD:HH:MM:SS display (swappable with Sendtric or MotionMail live timer GIFs).</sub></td>
    <td width="33.33%" valign="top"><code>BAN-05</code> <b>Marquee / Repeating Ticker Divider Strip</b><br/><sub>High-contrast repeating typographic ribbon used as an attention-grabbing top strip or visual break between hero and product sections.</sub></td>
    <td width="33.33%"></td>
  </tr>
</table>


### Heroes (5 blocks)

<table>
  <tr>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#HERO-01"><img src="docs/assets/blocks/HERO-01.png" alt="HERO-01 — Full-Bleed Image + Live-Text Hero" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#HERO-02"><img src="docs/assets/blocks/HERO-02.png" alt="HERO-02 — Split 50/50 Editorial Hero" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#HERO-03"><img src="docs/assets/blocks/HERO-03.png" alt="HERO-03 — Typography-First Hero (Image-Blocked Safe)" width="280" /></a></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top"><code>HERO-01</code> <b>Full-Bleed Image + Live-Text Hero</b><br/><sub>Flagship DTC hero: edge-to-edge swappable image above live editable eyebrow, serif headline, subhead, and bulletproof CTA.</sub></td>
    <td width="33.33%" valign="top"><code>HERO-02</code> <b>Split 50/50 Editorial Hero</b><br/><sub>Two-column asymmetric hero (image left, live copy + CTA right) with Outlook ghost table and crisp mobile stack.</sub></td>
    <td width="33.33%" valign="top"><code>HERO-03</code> <b>Typography-First Hero (Image-Blocked Safe)</b><br/><sub>High-deliverability editorial hero with zero hero image dependency. Ideal for Cart, Post-Purchase, Active on Site, and Winback.</sub></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#HERO-04"><img src="docs/assets/blocks/HERO-04.png" alt="HERO-04 — Dark Accent Launch Hero" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#HERO-05"><img src="docs/assets/blocks/HERO-05.png" alt="HERO-05 — Back-in-Stock Restock Alert Hero" width="280" /></a></td>
    <td width="33.33%"></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top"><code>HERO-04</code> <b>Dark Accent Launch Hero</b><br/><sub>Dramatic dark-band hero for VIP launches, subscription upgrades, and seasonal drops with crisp inverse typography.</sub></td>
    <td width="33.33%" valign="top"><code>HERO-05</code> <b>Back-in-Stock Restock Alert Hero</b><br/><sub>High-urgency restock header with pill badge, punchy headline, and direct PDP CTA.</sub></td>
    <td width="33.33%"></td>
  </tr>
</table>


### Text & Editorial (9 blocks)

<table>
  <tr>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#TEXT-01"><img src="docs/assets/blocks/TEXT-01.png" alt="TEXT-01 — Single-Column Editorial Block" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#TEXT-02"><img src="docs/assets/blocks/TEXT-02.png" alt="TEXT-02 — Founder Letter / Brand Note Card" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#TEXT-03"><img src="docs/assets/blocks/TEXT-03.png" alt="TEXT-03 — Numbered 3-Step &quot;How It Works&quot;" width="280" /></a></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top"><code>TEXT-01</code> <b>Single-Column Editorial Block</b><br/><sub>Clean, centered editorial section for brand story, education, or newsletter essays.</sub></td>
    <td width="33.33%" valign="top"><code>TEXT-02</code> <b>Founder Letter / Brand Note Card</b><br/><sub>Warm paper-tinted founder note with editorial border, personal greeting, and signature block.</sub></td>
    <td width="33.33%" valign="top"><code>TEXT-03</code> <b>Numbered 3-Step "How It Works"</b><br/><sub>Three crisp numbered steps for post-purchase onboarding, usage education, or quiz routine breakdowns.</sub></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#TEXT-04"><img src="docs/assets/blocks/TEXT-04.png" alt="TEXT-04 — Ingredient / Material Anatomy Breakdown" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#TEXT-05"><img src="docs/assets/blocks/TEXT-05.png" alt="TEXT-05 — Nutrition Facts / Hardware Spec Sheet Table" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#TEXT-06"><img src="docs/assets/blocks/TEXT-06.png" alt="TEXT-06 — Newsletter Masthead &amp; 3-Col Article Feed" width="280" /></a></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top"><code>TEXT-04</code> <b>Ingredient / Material Anatomy Breakdown</b><br/><sub>2×2 clean specification grid highlighting active ingredients, fabrics, or craft details.</sub></td>
    <td width="33.33%" valign="top"><code>TEXT-05</code> <b>Nutrition Facts / Hardware Spec Sheet Table</b><br/><sub>Structured high-trust tabular readout for active supplement dosages and macros, or hardware dimensions, capacity, and device compatibility.</sub></td>
    <td width="33.33%" valign="top"><code>TEXT-06</code> <b>Newsletter Masthead &amp; 3-Col Article Feed</b><br/><sub>Editorial issue masthead (publication title + volume/date) paired with a 3-column photo article digest for weekly content-led retention sends.</sub></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#TEXT-07"><img src="docs/assets/blocks/TEXT-07.png" alt="TEXT-07 — Daily Routine / AM-to-PM Protocol &amp; Recipe Card" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#TEXT-08"><img src="docs/assets/blocks/TEXT-08.png" alt="TEXT-08 — Care, Wash &amp; Product Maintenance Card" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#TEXT-09"><img src="docs/assets/blocks/TEXT-09.png" alt="TEXT-09 — Peak-Season Shipping Cutoff Calendar" width="280" /></a></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top"><code>TEXT-07</code> <b>Daily Routine / AM-to-PM Protocol &amp; Recipe Card</b><br/><sub>Time-of-day modular schedule mapping multi-SKU regimens (Morning, Midday, Evening) or 3-step consumable recipes into one sticky habit loop.</sub></td>
    <td width="33.33%" valign="top"><code>TEXT-08</code> <b>Care, Wash &amp; Product Maintenance Card</b><br/><sub>Post-purchase Day 7–14 longevity and care block reducing preventable returns and support tickets across apparel, carry, and drinkware.</sub></td>
    <td width="33.33%" valign="top"><code>TEXT-09</code> <b>Peak-Season Shipping Cutoff Calendar</b><br/><sub>Clean order-by deadline table (Standard, Express, Overnight, Digital Gift Card) driving urgency before holiday and peak gifting cutoffs.</sub></td>
  </tr>
</table>


### Product Blocks (12 blocks)

<table>
  <tr>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#PROD-01"><img src="docs/assets/blocks/PROD-01.png" alt="PROD-01 — Single Product Spotlight" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#PROD-02"><img src="docs/assets/blocks/PROD-02.png" alt="PROD-02 — 2-Column Product Grid" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#PROD-03"><img src="docs/assets/blocks/PROD-03.png" alt="PROD-03 — 3-Column Best Sellers Grid" width="280" /></a></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top"><code>PROD-01</code> <b>Single Product Spotlight</b><br/><sub>High-focus 50/50 product card with badge, title, price, 1-line benefit, and single CTA.</sub></td>
    <td width="33.33%" valign="top"><code>PROD-02</code> <b>2-Column Product Grid</b><br/><sub>Clean 2-column showcase with image, concise title, price, 1-line subtitle, and compact CTA.</sub></td>
    <td width="33.33%" valign="top"><code>PROD-03</code> <b>3-Column Best Sellers Grid</b><br/><sub>High-converting 3-SKU showcase with tight 4-word title ceiling, price, and MSO ghost table.</sub></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#PROD-04"><img src="docs/assets/blocks/PROD-04.png" alt="PROD-04 — Alternating Z-Pattern Feature Rows" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#PROD-05"><img src="docs/assets/blocks/PROD-05.png" alt="PROD-05 — Bundle &amp; Save Tiered Card (AOV Booster)" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#PROD-06"><img src="docs/assets/blocks/PROD-06.png" alt="PROD-06 — Flavor / Colorway Swatch Selector Strip" width="280" /></a></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top"><code>PROD-04</code> <b>Alternating Z-Pattern Feature Rows</b><br/><sub>Two alternating image+copy rows (left then right) for storytelling around product features.</sub></td>
    <td width="33.33%" valign="top"><code>PROD-05</code> <b>Bundle &amp; Save Tiered Card (AOV Booster)</b><br/><sub>High-AOV bundle block showing crossed-out value price, savings badge, included items, and single bundle CTA.</sub></td>
    <td width="33.33%" valign="top"><code>PROD-06</code> <b>Flavor / Colorway Swatch Selector Strip</b><br/><sub>Compact 6-swatch horizontal palette showcasing flavor varieties or product colorways without bloating email height.</sub></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#PROD-07"><img src="docs/assets/blocks/PROD-07.png" alt="PROD-07 — Own-SKU / Use-Case Comparison Matrix" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#PROD-08"><img src="docs/assets/blocks/PROD-08.png" alt="PROD-08 — Spend-Threshold GWP / Starter Kit Unboxing" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#PROD-09"><img src="docs/assets/blocks/PROD-09.png" alt="PROD-09 — Ecosystem Compatibility / &quot;Pairs Well With&quot; Strip" width="280" /></a></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top"><code>PROD-07</code> <b>Own-SKU / Use-Case Comparison Matrix</b><br/><sub>3-column side-by-side comparison of your own flagship SKUs or tiers by occasion, key specs, and price with per-column shop links.</sub></td>
    <td width="33.33%" valign="top"><code>PROD-08</code> <b>Spend-Threshold GWP / Starter Kit Unboxing</b><br/><sub>Itemized Starter Kit or Free Gift With Purchase unboxing breakdown highlighting complimentary accessories with explicit dollar values.</sub></td>
    <td width="33.33%" valign="top"><code>PROD-09</code> <b>Ecosystem Compatibility / "Pairs Well With" Strip</b><br/><sub>Compact horizontal cross-sell rows tagged with device or system compatibility (MagSafe, Fits 20L/30L, Stack Pairing) and quick-add pricing.</sub></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#PROD-10"><img src="docs/assets/blocks/PROD-10.png" alt="PROD-10 — Apparel Fit Spectrum &amp; Model Stats Card" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#PROD-11"><img src="docs/assets/blocks/PROD-11.png" alt="PROD-11 — Custom Monogram / Engraving / Formula Label Card" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#PROD-12"><img src="docs/assets/blocks/PROD-12.png" alt="PROD-12 — Digital E-Gift Card Block" width="280" /></a></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top"><code>PROD-10</code> <b>Apparel Fit Spectrum &amp; Model Stats Card</b><br/><sub>Eliminates sizing anxiety with a 3-point fit spectrum (Slim / Athletic / Relaxed), model height/weight stats, and a direct Size Finder CTA.</sub></td>
    <td width="33.33%" valign="top"><code>PROD-11</code> <b>Custom Monogram / Engraving / Formula Label Card</b><br/><sub>Split 50/50 personalization feature highlighting laser engraving, luggage monograms, or custom-blended formula bottle labels.</sub></td>
    <td width="33.33%" valign="top"><code>PROD-12</code> <b>Digital E-Gift Card Block</b><br/><sub>High-converting post-cutoff gifting module with a clean monochrome digital gift card graphic, denomination pills, and instant delivery messaging.</sub></td>
  </tr>
</table>


### Dynamic Product Blocks (6 blocks)

<table>
  <tr>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#DYN-01"><img src="docs/assets/blocks/DYN-01.png" alt="DYN-01 — Dynamic Abandoned Cart / Checkout Line Items" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#DYN-02"><img src="docs/assets/blocks/DYN-02.png" alt="DYN-02 — Dynamic Browse Abandonment Viewed Item" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#DYN-03"><img src="docs/assets/blocks/DYN-03.png" alt="DYN-03 — Dynamic Back-in-Stock / Price Drop Card" width="280" /></a></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top"><code>DYN-01</code> <b>Dynamic Abandoned Cart / Checkout Line Items</b><br/><sub>Klaviyo Django loop iterating over event.extra.line_items with product photo, title, qty, price, and checkout resume CTA.</sub></td>
    <td width="33.33%" valign="top"><code>DYN-02</code> <b>Dynamic Browse Abandonment Viewed Item</b><br/><sub>Highlights the exact SKU a subscriber viewed via Klaviyo Viewed Product event variables.</sub></td>
    <td width="33.33%" valign="top"><code>DYN-03</code> <b>Dynamic Back-in-Stock / Price Drop Card</b><br/><sub>Dynamic alert card for Price Drop or Back-in-Stock triggers showing item image, updated price, and direct buy CTA.</sub></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#DYN-04"><img src="docs/assets/blocks/DYN-04.png" alt="DYN-04 — Transactional Order &amp; Shipping Summary Card" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#DYN-05"><img src="docs/assets/blocks/DYN-05.png" alt="DYN-05 — Dynamic Replenishment / 1-Click Reorder Card" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#DYN-06"><img src="docs/assets/blocks/DYN-06.png" alt="DYN-06 — Transactional Shipping &amp; Delivery Status Card" width="280" /></a></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top"><code>DYN-04</code> <b>Transactional Order &amp; Shipping Summary Card</b><br/><sub>Clean Klaviyo transactional receipt card showing order number, dynamic line items, subtotal, shipping address, and track-order CTA.</sub></td>
    <td width="33.33%" valign="top"><code>DYN-05</code> <b>Dynamic Replenishment / 1-Click Reorder Card</b><br/><sub>Non-subscriber replenishment card triggered 25–60 days post-purchase with dynamic SKU, days-since-order badge, 1-click reorder CTA, and Subscribe &amp; Save upgrade CTA.</sub></td>
    <td width="33.33%" valign="top"><code>DYN-06</code> <b>Transactional Shipping &amp; Delivery Status Card</b><br/><sub>High-open-rate shipping tracker with 4-step Outlook-safe progress bar, carrier, monospace tracking number, ETA, shipping address, and Track Package CTA for Shopify, Malomo, Wonderment, and AfterShip.</sub></td>
  </tr>
</table>


### Klaviyo Product Feeds (2 blocks)

<table>
  <tr>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#KPF-01"><img src="docs/assets/blocks/KPF-01.png" alt="KPF-01 — 2-Column Klaviyo Catalog Feed" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#KPF-02"><img src="docs/assets/blocks/KPF-02.png" alt="KPF-02 — 3-Column Klaviyo Catalog Feed" width="280" /></a></td>
    <td width="33.33%"></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top"><code>KPF-01</code> <b>2-Column Klaviyo Catalog Feed</b><br/><sub>Personalized 2-column recommendation block structured for Klaviyo catalog feeds (feeds.Recommended_Products).</sub></td>
    <td width="33.33%" valign="top"><code>KPF-02</code> <b>3-Column Klaviyo Catalog Feed</b><br/><sub>Compact 3-column dynamic catalog feed for cross-sell, price-drop, and newsletter discovery.</sub></td>
    <td width="33.33%"></td>
  </tr>
</table>


### Category Blocks (5 blocks)

<table>
  <tr>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#CAT-01"><img src="docs/assets/blocks/CAT-01.png" alt="CAT-01 — 2×2 Visual Category Grid" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#CAT-02"><img src="docs/assets/blocks/CAT-02.png" alt="CAT-02 — Horizontal 3-Tile Category Strip" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#CAT-03"><img src="docs/assets/blocks/CAT-03.png" alt="CAT-03 — Category Pill / Button Nav Row" width="280" /></a></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top"><code>CAT-01</code> <b>2×2 Visual Category Grid</b><br/><sub>Four clickable collection cards guiding browsers to their preferred category.</sub></td>
    <td width="33.33%" valign="top"><code>CAT-02</code> <b>Horizontal 3-Tile Category Strip</b><br/><sub>Compact 3-column category row for footer-adjacent discovery or quick navigation.</sub></td>
    <td width="33.33%" valign="top"><code>CAT-03</code> <b>Category Pill / Button Nav Row</b><br/><sub>Clean full-width stacked or inline category links for high-click-rate mobile browsing.</sub></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#CAT-04"><img src="docs/assets/blocks/CAT-04.png" alt="CAT-04 — Story-Bubble Circular Category Nav Strip" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#CAT-05"><img src="docs/assets/blocks/CAT-05.png" alt="CAT-05 — Shop-by-Price / Gift Guide Tier Grid" width="280" /></a></td>
    <td width="33.33%"></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top"><code>CAT-04</code> <b>Story-Bubble Circular Category Nav Strip</b><br/><sub>Instagram-Stories-style 4-column circular thumbnail navigation row placed right below the header for ultra-high mobile click-through.</sub></td>
    <td width="33.33%" valign="top"><code>CAT-05</code> <b>Shop-by-Price / Gift Guide Tier Grid</b><br/><sub>4-tile budget tier grid (Under $25, Under $50, Under $100, Splurge) engineered for Q4, Mother’s Day, and Father’s Day gift guides.</sub></td>
    <td width="33.33%"></td>
  </tr>
</table>


### Coupon & Offer Blocks (7 blocks)

<table>
  <tr>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#CPN-01"><img src="docs/assets/blocks/CPN-01.png" alt="CPN-01 — Dynamic Klaviyo Coupon Dashed Box" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#CPN-02"><img src="docs/assets/blocks/CPN-02.png" alt="CPN-02 — Tiered Savings Breakdown" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#CPN-03"><img src="docs/assets/blocks/CPN-03.png" alt="CPN-03 — Secondary Dark Promo Banner" width="280" /></a></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top"><code>CPN-01</code> <b>Dynamic Klaviyo Coupon Dashed Box</b><br/><sub>High-clarity offer callout featuring Klaviyo unique coupon code tag, monospace code display, expiry note, and CTA.</sub></td>
    <td width="33.33%" valign="top"><code>CPN-02</code> <b>Tiered Savings Breakdown</b><br/><sub>3-tier Buy More Save More strip ideal for seasonal sales, BFCM, and AOV lift campaigns.</sub></td>
    <td width="33.33%" valign="top"><code>CPN-03</code> <b>Secondary Dark Promo Banner</b><br/><sub>Compact high-contrast mid-email promo callout for secondary perks or free gift with purchase.</sub></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#CPN-04"><img src="docs/assets/blocks/CPN-04.png" alt="CPN-04 — Cost-Per-Serving / Itemized Receipt Savings Card" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#CPN-05"><img src="docs/assets/blocks/CPN-05.png" alt="CPN-05 — Gamified &quot;Click to Reveal&quot; Mystery Gift Block" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#CPN-06"><img src="docs/assets/blocks/CPN-06.png" alt="CPN-06 — Dual-Offer Comparison (Subscribe vs. One-Time)" width="280" /></a></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top"><code>CPN-04</code> <b>Cost-Per-Serving / Itemized Receipt Savings Card</b><br/><sub>Monospace itemized-receipt value anchor contrasting daily cost against status-quo alternatives ($1.33/day vs $6.25 coffee shop).</sub></td>
    <td width="33.33%" valign="top"><code>CPN-05</code> <b>Gamified "Click to Reveal" Mystery Gift Block</b><br/><sub>High-CTR interactive mystery offer block presenting 3 selectable gift cards that link directly to mystery-offer landing pages.</sub></td>
    <td width="33.33%" valign="top"><code>CPN-06</code> <b>Dual-Offer Comparison (Subscribe vs. One-Time)</b><br/><sub>Side-by-side sale offer box contrasting subscription savings (40% OFF) against one-time purchase discounts (20% OFF) to maximize LTV.</sub></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#CPN-07"><img src="docs/assets/blocks/CPN-07.png" alt="CPN-07 — Daily Deal Strip &amp; Stacked Promo Jump-List" width="280" /></a></td>
    <td width="33.33%"></td>
    <td width="33.33%"></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top"><code>CPN-07</code> <b>Daily Deal Strip &amp; Stacked Promo Jump-List</b><br/><sub>Featured Deal-of-the-Day spotlight strip paired with a high-contrast dark stacked promo index with right-aligned chevron links.</sub></td>
    <td width="33.33%"></td>
    <td width="33.33%"></td>
  </tr>
</table>


### CTA & Conversion (6 blocks)

<table>
  <tr>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#CTA-01"><img src="docs/assets/blocks/CTA-01.png" alt="CTA-01 — High-Contrast Centered CTA Band" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#CTA-02"><img src="docs/assets/blocks/CTA-02.png" alt="CTA-02 — Dual-Path Split CTA (Stay vs. Opt-Down)" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#CTA-03"><img src="docs/assets/blocks/CTA-03.png" alt="CTA-03 — Risk-Reversal 30-Day Guarantee Seal" width="280" /></a></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top"><code>CTA-01</code> <b>High-Contrast Centered CTA Band</b><br/><sub>Clean closing conversion band with short nudge and single bulletproof CTA.</sub></td>
    <td width="33.33%" valign="top"><code>CTA-02</code> <b>Dual-Path Split CTA (Stay vs. Opt-Down)</b><br/><sub>Two clean actions (Primary Keep Me In + Secondary Unsubscribe/Less Often) ideal for Sunset &amp; Winback flows.</sub></td>
    <td width="33.33%" valign="top"><code>CTA-03</code> <b>Risk-Reversal 30-Day Guarantee Seal</b><br/><sub>High-trust guarantee &amp; concierge block placed near cart/checkout CTAs to eliminate purchase anxiety.</sub></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#CTA-04"><img src="docs/assets/blocks/CTA-04.png" alt="CTA-04 — Quiz / Protocol Finder Entry Card" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#CTA-05"><img src="docs/assets/blocks/CTA-05.png" alt="CTA-05 — HSA/FSA Eligibility &amp; 0% APR BNPL Strip" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#CTA-06"><img src="docs/assets/blocks/CTA-06.png" alt="CTA-06 — Multi-Audience Split CTA Row &amp; Dual-Intent CTAs" width="280" /></a></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top"><code>CTA-04</code> <b>Quiz / Protocol Finder Entry Card</b><br/><sub>Framed card-in-canvas driving undecided subscribers into a 60-second Product Quiz, Supplement Stack Builder, or Carry Finder.</sub></td>
    <td width="33.33%" valign="top"><code>CTA-05</code> <b>HSA/FSA Eligibility &amp; 0% APR BNPL Strip</b><br/><sub>High-AOV purchase-friction reducer combining pre-tax HSA/FSA eligibility (Truemed) with 0% APR monthly financing (Affirm / Shop Pay).</sub></td>
    <td width="33.33%" valign="top"><code>CTA-06</code> <b>Multi-Audience Split CTA Row &amp; Dual-Intent CTAs</b><br/><sub>3-button horizontal audience splitter (Shop Women / Shop Men / Shop Kids) plus dual-intent hero routing (Get Started / Learn More).</sub></td>
  </tr>
</table>


### Brand & Comparison (6 blocks)

<table>
  <tr>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#BRND-01"><img src="docs/assets/blocks/BRND-01.png" alt="BRND-01 — 3-Column USP Value Prop Bar" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#BRND-02"><img src="docs/assets/blocks/BRND-02.png" alt="BRND-02 — &quot;Us vs. Them&quot; Comparison Table" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#BRND-03"><img src="docs/assets/blocks/BRND-03.png" alt="BRND-03 — Brand Mission / Values Manifesto Callout" width="280" /></a></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top"><code>BRND-01</code> <b>3-Column USP Value Prop Bar</b><br/><sub>Three crisp trust pillars with clean typographic icons (no broken icon PNGs) and concise 2-line captions.</sub></td>
    <td width="33.33%" valign="top"><code>BRND-02</code> <b>"Us vs. Them" Comparison Table</b><br/><sub>High-converting DTC objection-buster contrasting your brand against conventional alternatives.</sub></td>
    <td width="33.33%" valign="top"><code>BRND-03</code> <b>Brand Mission / Values Manifesto Callout</b><br/><sub>Editorial dark-accent manifesto block anchoring brand identity in Welcome &amp; Storytelling sends.</sub></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#BRND-04"><img src="docs/assets/blocks/BRND-04.png" alt="BRND-04 — Certifications &amp; Ingredient Traceability Module" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#BRND-05"><img src="docs/assets/blocks/BRND-05.png" alt="BRND-05 — Omnichannel Retail &amp; Marketplace Locator Strip" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#BRND-06"><img src="docs/assets/blocks/BRND-06.png" alt="BRND-06 — Social Impact / 1-for-1 Give-Back Counter Block" width="280" /></a></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top"><code>BRND-04</code> <b>Certifications &amp; Ingredient Traceability Module</b><br/><sub>Third-party testing badge strip (NSF Certified, GMP, B-Corp, Lab Tested) paired with an ingredient origin traceability table.</sub></td>
    <td width="33.33%" valign="top"><code>BRND-05</code> <b>Omnichannel Retail &amp; Marketplace Locator Strip</b><br/><sub>Retail credibility strip showcasing brick-and-mortar and marketplace availability (Target, Whole Foods, Amazon Prime) with a Store Locator CTA.</sub></td>
    <td width="33.33%" valign="top"><code>BRND-06</code> <b>Social Impact / 1-for-1 Give-Back Counter Block</b><br/><sub>Mission-driven impact milestone block (e.g., 100M+ donated) with a 3-step You Buy → We Match → Impact Grows visual breakdown.</sub></td>
  </tr>
</table>


### Testimonials & Reviews (6 blocks)

<table>
  <tr>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#REV-01"><img src="docs/assets/blocks/REV-01.png" alt="REV-01 — 5-Star Featured Quote Card" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#REV-02"><img src="docs/assets/blocks/REV-02.png" alt="REV-02 — 2-Column Verified Customer Reviews" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#REV-03"><img src="docs/assets/blocks/REV-03.png" alt="REV-03 — Before &amp; After Visual Proof Block" width="280" /></a></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top"><code>REV-01</code> <b>5-Star Featured Quote Card</b><br/><sub>High-impact verified customer review with 5-star rating, pull-quote, and reviewer attribution.</sub></td>
    <td width="33.33%" valign="top"><code>REV-02</code> <b>2-Column Verified Customer Reviews</b><br/><sub>Side-by-side customer reviews stacking cleanly on mobile for social proof density.</sub></td>
    <td width="33.33%" valign="top"><code>REV-03</code> <b>Before &amp; After Visual Proof Block</b><br/><sub>Side-by-side transformation card with timeframe labels and honest clinical/customer caption.</sub></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#REV-04"><img src="docs/assets/blocks/REV-04.png" alt="REV-04 — UGC 3-Photo Community Strip" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#REV-05"><img src="docs/assets/blocks/REV-05.png" alt="REV-05 — Expert / Medical Advisory / Author Spotlight Card" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#REV-06"><img src="docs/assets/blocks/REV-06.png" alt="REV-06 — 1-Click Star Rating / Review Request &amp; NPS Block" width="280" /></a></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top"><code>REV-04</code> <b>UGC 3-Photo Community Strip</b><br/><sub>Three square lifestyle/UGC tiles with social handle CTA for community warmth.</sub></td>
    <td width="33.33%" valign="top"><code>REV-05</code> <b>Expert / Medical Advisory / Author Spotlight Card</b><br/><sub>Credentialed authority card featuring a circular portrait, MD/PhD/CEO/Athlete credentials, and scientific endorsement pull-quote.</sub></td>
    <td width="33.33%" valign="top"><code>REV-06</code> <b>1-Click Star Rating / Review Request &amp; NPS Block</b><br/><sub>Post-purchase review collection block with 5 clickable star rating tiles wired for Klaviyo Reviews, Okendo, Junip, or Yotpo.</sub></td>
  </tr>
</table>


### Social Proof & Retention (15 blocks)

<table>
  <tr>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#RET-01"><img src="docs/assets/blocks/RET-01.png" alt="RET-01 — &quot;As Seen In&quot; Press Logo Bar + Pull Quote" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#RET-02"><img src="docs/assets/blocks/RET-02.png" alt="RET-02 — Proof-Stat 3-Metric Counter Bar" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#RET-03"><img src="docs/assets/blocks/RET-03.png" alt="RET-03 — SMS Cross-Promotion Block (Tap-to-Text)" width="280" /></a></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top"><code>RET-01</code> <b>"As Seen In" Press Logo Bar + Pull Quote</b><br/><sub>Editorial third-party press validation strip with clean live-text typographic mastheads + featured quote.</sub></td>
    <td width="33.33%" valign="top"><code>RET-02</code> <b>Proof-Stat 3-Metric Counter Bar</b><br/><sub>Three bold clinical or customer metrics arranged horizontally for instant visual credibility.</sub></td>
    <td width="33.33%" valign="top"><code>RET-03</code> <b>SMS Cross-Promotion Block (Tap-to-Text)</b><br/><sub>Migrates email subscribers onto owned SMS using mobile sms:// tap-to-text CTA for VIP drops &amp; instant credit.</sub></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#RET-04"><img src="docs/assets/blocks/RET-04.png" alt="RET-04 — Referral Block (&quot;Give $20, Get $20&quot;)" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#RET-05"><img src="docs/assets/blocks/RET-05.png" alt="RET-05 — Subscribe &amp; Save Auto-Delivery Perks" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#RET-05B"><img src="docs/assets/blocks/RET-05B.png" alt="RET-05B — Loyalty Points &amp; Store Credit Balance Card" width="280" /></a></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top"><code>RET-04</code> <b>Referral Block ("Give $20, Get $20")</b><br/><sub>High-LTV post-purchase referral block with 3-step breakdown and referral link CTA.</sub></td>
    <td width="33.33%" valign="top"><code>RET-05</code> <b>Subscribe &amp; Save Auto-Delivery Perks</b><br/><sub>Converts repeat buyers onto recurring subscriptions (Recharge / Skio / Stay AI) with flexibility callouts.</sub></td>
    <td width="33.33%" valign="top"><code>RET-05B</code> <b>Loyalty Points &amp; Store Credit Balance Card</b><br/><sub>Dynamic rewards &amp; expiring store credit card for Rise.ai, Yotpo, or Smile.io Klaviyo flows.</sub></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#RET-06"><img src="docs/assets/blocks/RET-06.png" alt="RET-06 — 1-Click Zero-Party Data Poll (Klaviyo Property Link)" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#RET-07"><img src="docs/assets/blocks/RET-07.png" alt="RET-07 — Video Thumbnail Block with Play Overlay" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#RET-08"><img src="docs/assets/blocks/RET-08.png" alt="RET-08 — Order / Shipping Milestone Progress Bar" width="280" /></a></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top"><code>RET-06</code> <b>1-Click Zero-Party Data Poll (Klaviyo Property Link)</b><br/><sub>Works in EVERY inbox without AMP: clicking any option updates a Klaviyo profile property via {% update_property_link %}.</sub></td>
    <td width="33.33%" valign="top"><code>RET-07</code> <b>Video Thumbnail Block with Play Overlay</b><br/><sub>Inbox-safe clickable video poster linking to product demos, founder clips, or how-to tutorials.</sub></td>
    <td width="33.33%" valign="top"><code>RET-08</code> <b>Order / Shipping Milestone Progress Bar</b><br/><sub>Clean 3-step visual tracker (Ordered → Packed → On The Way) for Post-Purchase onboarding emails.</sub></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#RET-09"><img src="docs/assets/blocks/RET-09.png" alt="RET-09 — Results / Habit Milestone Timeline (Day 1 to Month 3)" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#RET-10"><img src="docs/assets/blocks/RET-10.png" alt="RET-10 — Interactive Visual Product Poll Grid" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#RET-11"><img src="docs/assets/blocks/RET-11.png" alt="RET-11 — Early-Access SMS Mockup &amp; Mobile App Drop Card" width="280" /></a></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top"><code>RET-09</code> <b>Results / Habit Milestone Timeline (Day 1 to Month 3)</b><br/><sub>Sets realistic expectations and builds subscription retention by mapping biological or habit milestones across Day 1, Month 1, and Month 3.</sub></td>
    <td width="33.33%" valign="top"><code>RET-10</code> <b>Interactive Visual Product Poll Grid</b><br/><sub>3-tile visual SKU poll wired to Klaviyo {% update_property_link %} so tapping any product records subscriber buying intent automatically.</sub></td>
    <td width="33.33%" valign="top"><code>RET-11</code> <b>Early-Access SMS Mockup &amp; Mobile App Drop Card</b><br/><sub>High-converting simulated phone-input SMS early-access box paired with an app-exclusive drop and raffle callout.</sub></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#RET-12"><img src="docs/assets/blocks/RET-12.png" alt="RET-12 — Personal Data / Biometric App Recap Card" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#RET-13"><img src="docs/assets/blocks/RET-13.png" alt="RET-13 — VIP Club Gate &amp; Challenge / Giveaway Card" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#RET-14"><img src="docs/assets/blocks/RET-14.png" alt="RET-14 — Loyalty VIP Tier Status &amp; Progress Bar Card" width="280" /></a></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top"><code>RET-12</code> <b>Personal Data / Biometric App Recap Card</b><br/><sub>Dark-surface personal KPI dashboard (Monthly Wrapped, Sleep Score, Strain, Streak) driving companion app re-engagement and retention.</sub></td>
    <td width="33.33%" valign="top"><code>RET-13</code> <b>VIP Club Gate &amp; Challenge / Giveaway Card</b><br/><sub>High-contrast membership signup gate or sweepstakes/challenge entry block complete with official No Purchase Necessary fine-print bar.</sub></td>
    <td width="33.33%" valign="top"><code>RET-14</code> <b>Loyalty VIP Tier Status &amp; Progress Bar Card</b><br/><sub>VIP tier status card with current tier pill, points balance, Outlook-safe HTML progress bar to next tier, and 3-column perks matrix for Yotpo Loyalty, Smile.io, LoyaltyLion, and Rivo.</sub></td>
  </tr>
</table>


### Subscription & Billing (3 blocks)

<table>
  <tr>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#SUB-01"><img src="docs/assets/blocks/SUB-01.png" alt="SUB-01 — Upcoming Subscription Action Card" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#SUB-02"><img src="docs/assets/blocks/SUB-02.png" alt="SUB-02 — Failed Payment / Expiring Card Dunning Card" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#SUB-03"><img src="docs/assets/blocks/SUB-03.png" alt="SUB-03 — Cancelled Subscription Winback &amp; 1-Click Reactivation Card" width="280" /></a></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top"><code>SUB-01</code> <b>Upcoming Subscription Action Card</b><br/><sub>Active-subscriber retention card (Recharge / Skio / Stay AI) showing next refill date, SKU, and 1-click Swap, Skip, Delay, or Add-On CTAs.</sub></td>
    <td width="33.33%" valign="top"><code>SUB-02</code> <b>Failed Payment / Expiring Card Dunning Card</b><br/><sub>High-trust billing recovery alert for failed payments or expiring cards to prevent involuntary Recharge / Skio / Stay AI subscription churn.</sub></td>
    <td width="33.33%" valign="top"><code>SUB-03</code> <b>Cancelled Subscription Winback &amp; 1-Click Reactivation Card</b><br/><sub>Churned-subscriber winback card featuring cancelled SKU, comeback offer callout, 1-click magic-link reactivation CTA, cadence swap link, and Klaviyo update_property_link churn-reason tap for Recharge, Skio, Loop, and Stay AI.</sub></td>
  </tr>
</table>


### Footers & Plain-Text (7 blocks)

<table>
  <tr>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#FTR-01"><img src="docs/assets/blocks/FTR-01.png" alt="FTR-01 — Full DTC Footer (Nav, Social &amp; Klaviyo Compliance)" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#FTR-02"><img src="docs/assets/blocks/FTR-02.png" alt="FTR-02 — Minimal Editorial Footer" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#FTR-03"><img src="docs/assets/blocks/FTR-03.png" alt="FTR-03 — Plain-Text Compliance Sign-Off Footer" width="280" /></a></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top"><code>FTR-01</code> <b>Full DTC Footer (Nav, Social &amp; Klaviyo Compliance)</b><br/><sub>Complete dark-band DTC footer with nav links, social links, reason-for-receiving, org address, and required Klaviyo unsubscribe tags.</sub></td>
    <td width="33.33%" valign="top"><code>FTR-02</code> <b>Minimal Editorial Footer</b><br/><sub>Lightweight surface-tinted footer for newsletters, sunset flows, and clean editorial sends.</sub></td>
    <td width="33.33%" valign="top"><code>FTR-03</code> <b>Plain-Text Compliance Sign-Off Footer</b><br/><sub>Left-aligned minimal compliance line paired with PLAIN-01 personal founder notes.</sub></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#FTR-04"><img src="docs/assets/blocks/FTR-04.png" alt="FTR-04 — FDA &amp; Clinical Footnote Compliance Band" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#FTR-05"><img src="docs/assets/blocks/FTR-05.png" alt="FTR-05 — Mobile-First Stacked Chevron Nav Footer" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#PLAIN-01"><img src="docs/assets/blocks/PLAIN-01.png" alt="PLAIN-01 — 1:1 Plain-Text Personal Founder Email" width="280" /></a></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top"><code>FTR-04</code> <b>FDA &amp; Clinical Footnote Compliance Band</b><br/><sub>Mandatory US supplement &amp; wellness compliance module featuring the bordered FDA disclaimer box and numbered clinical citation footnotes.</sub></td>
    <td width="33.33%" valign="top"><code>FTR-05</code> <b>Mobile-First Stacked Chevron Nav Footer</b><br/><sub>App-style dark footer with full-width tap-friendly stacked navigation rows, right chevrons, and required Klaviyo compliance tags.</sub></td>
    <td width="33.33%" valign="top"><code>PLAIN-01</code> <b>1:1 Plain-Text Personal Founder Email</b><br/><sub>Zero-chrome personal email layout for ultra-high deliverability, reply rates, and VIP/Welcome #3/Winback.</sub></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#PLAIN-02"><img src="docs/assets/blocks/PLAIN-02.png" alt="PLAIN-02 — Research-TOC &amp; Linked Directory Hybrid Letter" width="280" /></a></td>
    <td width="33.33%"></td>
    <td width="33.33%"></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top"><code>PLAIN-02</code> <b>Research-TOC &amp; Linked Directory Hybrid Letter</b><br/><sub>High-deliverability personal or research letter featuring a thin masthead, "In this email:" bulleted summary box, and direct SKU links.</sub></td>
    <td width="33.33%"></td>
    <td width="33.33%"></td>
  </tr>
</table>


### Support & FAQ (2 blocks)

<table>
  <tr>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#SUP-01"><img src="docs/assets/blocks/SUP-01.png" alt="SUP-01 — Customer Care / Concierge Block" width="280" /></a></td>
    <td width="33.33%" valign="top" align="center"><a href="https://heywillevans.github.io/email-design-system/#SUP-02"><img src="docs/assets/blocks/SUP-02.png" alt="SUP-02 — Compact FAQ Q&amp;A Block" width="280" /></a></td>
    <td width="33.33%"></td>
  </tr>
  <tr>
    <td width="33.33%" valign="top"><code>SUP-01</code> <b>Customer Care / Concierge Block</b><br/><sub>Friendly human-support block encouraging replies for shade matching, sizing, or order help.</sub></td>
    <td width="33.33%" valign="top"><code>SUP-02</code> <b>Compact FAQ Q&amp;A Block</b><br/><sub>Three crisp Q&amp;A items answering top purchase objections (shipping, sensitive skin, returns).</sub></td>
    <td width="33.33%"></td>
  </tr>
</table>


---

## Why I Built It

Design has been the hardest thing for my agency to replicate with AI, and I've seen a lot of AI slop out there. Part of the problem is that there's been no open-source skill with deep foundational context on what it actually takes to build modular, inbox-safe emails at scale — **before** you even move into adding your brand DNA.

So we open-sourced the foundational Lego-brick system we use across eCommerce brands at FlowCandy. Start with clean, black-and-white modular blocks, layer your brand style on top, and drop the result straight into Klaviyo's drag-and-drop editor so your team can edit everything visually.

---

## Contributing & License

Contributions are welcome — new modular blocks, CRM adapters (Omnisend, Mailchimp, HubSpot), and rendering improvements. See [CONTRIBUTING.md](CONTRIBUTING.md).

**MIT License** — use it, fork it, ship it for your brand or your clients.

---

## About

Built by **Will Evans** and the team at **[FlowCandy](https://flowcandy.com)** — we've built hundreds of Email Design Systems and retention programs for eCommerce brands.

If this saves your team hours every week, **star the repo** so other brands and marketers can find it.
