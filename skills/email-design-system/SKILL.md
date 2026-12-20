---
name: email-design-system
description: Build modular, Klaviyo drag-and-drop (SYSTEM_DRAGGABLE native sections & USER_DRAGGABLE hybrid) eCommerce emails tailored exactly to your brand — 100 black-and-white foundational email blocks across 16 categories you style to your own brand, with Figma EDS staging and 1:1 Klaviyo Universal Content export.
---

# Email Design System (by Will Evans / FlowCandy)

Build modular, inbox-safe emails in **Klaviyo's drag-and-drop editor** tailored exactly to your brand using **100 modular email blocks across 16 categories**. Out of the box, the blocks are intentionally clean black-and-white foundations — style them to your own brand (`tokens.json` + `brand-dna.md`), optionally stage in **Figma** for approval, and export as **native Klaviyo Drag-and-Drop (`SYSTEM_DRAGGABLE` + `content_type: "section"` Universal Content)** or editable `USER_DRAGGABLE` Hybrid HTML.

> **Path Note:** All paths below (`scripts/`, `blocks/`, `tokens/`, `references/`) are **relative to this skill directory** (the folder containing this `SKILL.md`, e.g. `.agents/skills/email-design-system/`, `.claude/skills/email-design-system/`, or `skills/email-design-system/`). Resolve `<SKILL_DIR>` to that folder when running CLI commands from a user's project workspace.

## Core Principles

1. **Modular Lego-Brick Blocks:** Always pick exact block IDs from `blocks/manifest.json` (`HDR-01`, `HERO-01`, `PROD-03`, `DYN-05`, `BRND-02`, `FTR-01`) rather than inventing ad-hoc email tables.
2. **True Klaviyo Drag-and-Drop First (`SYSTEM_DRAGGABLE`):** When pushing via the Klaviyo API, **default to native `SYSTEM_DRAGGABLE` templates + `content_type: "section"` Universal Content** (revision `2026-10-15`) so templates open directly in Klaviyo's Visual Drag-and-Drop Editor from *Content → Templates* (not the split HTML code editor). Keep `USER_DRAGGABLE` Hybrid HTML (`data-klaviyo-region="true"`, `.klaviyo-block`) for manual HTML imports or legacy workflows.
3. **1:1 Figma-to-Klaviyo Parity & Light-Mode Fidelity:** When a brand EDS is approved in Figma, the Klaviyo export MUST match it pixel-for-pixel (real uploaded brand logo PNG, exact pill/card colors, section rhythm, and crisp Light Mode without OS dark-mode CSS hijacking previews).
4. **Real Assets Only (Uploaded to Klaviyo CDN):** Convert SVG brand logos to crisp 2× transparent PNG (`~312px` wide) and upload logos + real product imagery via `POST /api/image-upload/` (`push-klaviyo.mjs --upload-image`) so every native Klaviyo `image` block has a valid `asset_id` + `src` and never falls back to plain text or broken `./` links.

---

## Workflow 1 — Style to Your Own Brand (`"Style email-design-system to https://yoursite.com"`)

When a user asks to style the Email Design System to their brand:
1. **Fetch & Inspect:** Read the user's homepage (and key product/about pages), plus any extra references they share (**Meta Ad Library / ad URLs**, **previous winning emails via Klaviyo MCP**, **Figma boards via Figma MCP**, or a **Brand DNA card**). See `PROMPTS.md` (in the repo root) for copy-paste brand-styling and multi-client agency prompts.
2. **Extract Visual System:** Pull palette (`bg_canvas`, `bg_surface`, `bg_muted`, `bg_dark`, `accent_primary`, `accent_text`, `text_primary`), display & body fonts + email-safe fallbacks, button radius (`0px` / `4px` / `999px`), logo URLs (`logo_light_url`, `logo_dark_url`, `logo_width`), and voice/tone.
3. **Save & Verify Reusable Brand Files:** Write `./tokens.json` (matching `tokens/default-tokens.json`) and `./brand-dna.md` (matching `tokens/brand-dna.template.md`), then verify color contrast:
```bash
node <SKILL_DIR>/scripts/lint-email.mjs --tokens ./tokens.json
```

See `references/brand-rules-and-dna.md` for full details.

---

## Workflow 2 — Build a Modular Email for Klaviyo

1. **Pick Blocks:** Consult `blocks/manifest.json` and choose the exact ordered block IDs from the 100 modular blocks across 16 categories that match the user's request, honoring each block's slot word-count limits.
2. **Compile Klaviyo Hybrid HTML + Universal Content Blocks:**
```bash
node <SKILL_DIR>/scripts/build-email.mjs \
  --blocks BAN-01,HDR-01,HERO-01,PROD-03,REV-01,FTR-01 \
  --title "Your Email Subject" \
  --preheader "Short inbox preview snippet" \
  --tokens ./tokens.json \
  --out ./output/email.html \
  --universal-dir ./output/universal-blocks/
```
*(Or pass `--config ./email.json` with per-block copy/image overrides. Pass `--preview` to resolve Klaviyo dynamic tags for local browser/screenshot preview; omit `--preview` for production Klaviyo output with hosted placeholder URLs and live Django tags.)*
3. **Verify Inbox, Outlook, Dark-Mode & Klaviyo Syntax:**
```bash
node <SKILL_DIR>/scripts/lint-email.mjs ./output/email.html --tokens ./tokens.json
```
4. **Run the FlowCandy Email QA Auditor before Klaviyo export:**
```bash
# Use --mode eds only while the HTML still has foundation placeholder URLs/images.
# Switch to the default production mode after real brand URLs and Klaviyo CDN assets are in place.
node <SKILL_DIR>/scripts/qa-audit.mjs ./output/email.html --tokens ./tokens.json --mode eds
```
   Read `references/email-qa-auditor.md` and `references/flowcandy-qa-checklists.md`. Fix every **Blocker**, log the exact KB size, then complete the Manual Checks (from name/address, subject, preview text, approved design parity, mobile preview, live coupon/feed test, UTMs, Smart Sending, segment, Email on Acid / Outlook).
5. **Optional — Render Full-Height Desktop, Mobile & Dark-Mode PNG Previews:**
```bash
node <SKILL_DIR>/scripts/render-preview.mjs ./output/email.html --mobile --dark --out-dir ./output/previews/
```
6. **Optional — Stage in Figma for Client Approval:**
   - Before building in Figma, read `references/figma-eds-spec.md` (covers `whoami` Full-seat/Pro check, canonical 4-page structure, calling `resize()` **before** `textAutoResize = 'HEIGHT'`, clearing default white fills on nested auto-layout containers, and mandatory visual QA screenshots).
7. **Export to Klaviyo (Preferred: Native Drag-and-Drop via API `2026-10-15`):**
   - **Always read `references/klaviyo-native-drag-and-drop-spec.md` before pushing via API.** Require a **Private API Key (`pk_...`)** with **Templates: Full Access** + **Images: Full Access** (not the 6-char Public Site ID).
   - **Step A — Upload real brand logo PNG + product images to Klaviyo CDN:**
```bash
node <SKILL_DIR>/scripts/push-klaviyo.mjs --upload-image ./assets/logo-dark.png --name brand-logo
```
   - **Step B — Push native Drag-and-Drop sections (`content_type: "section"`) + `SYSTEM_DRAGGABLE` template:**
```bash
node <SKILL_DIR>/scripts/push-klaviyo.mjs ./output/native-sections/ --mode native-section --prefix "Brand | "
node <SKILL_DIR>/scripts/push-klaviyo.mjs ./output/abandoned-cart-native.json --mode native-template --name "Brand | Abandoned Cart" --save-html ./output/klaviyo-rendered.html
```
   - **Step C — Mandatory Desktop + Mobile Visual QA:** Render Klaviyo's returned `--save-html` at both desktop and mobile (`render-preview.mjs ./output/klaviyo-rendered.html --mobile`) and inspect both PNGs to confirm 600px desktop framing (`content_color_type: "section"`), single-line mobile pills, clean native `2-columns-33%-67%` dynamic cards, and 1:1 Figma parity.
   - **Fallback / Manual Import (`USER_DRAGGABLE` Hybrid HTML):** Upload `./output/email.html` in *Klaviyo → Content → Templates → Import*, OR push via `--mode hybrid` / `--mode universal` (revision `2026-10-15`, includes required `display_options: { show_on: "all" }`):
```bash
node <SKILL_DIR>/scripts/push-klaviyo.mjs ./output/email.html --mode hybrid --name "My Email"
node <SKILL_DIR>/scripts/push-klaviyo.mjs ./output/universal-blocks/ --mode universal --prefix "Brand | "
```
   Hybrid push runs `qa-audit.mjs` first and refuses Blockers unless `--force` is passed. Use `--qa-mode eds` only for foundation HTML.

## Reference Files
- `blocks/manifest.json` — All **100 modular blocks across 16 categories**, 5 atomic primitives, slot limits, and preview image paths (`docs/assets/blocks/<ID>.png`).
- `references/brand-rules-and-dna.md` — How to style to your own brand (website URL, ad URLs, Klaviyo MCP, Figma MCP).
- `references/klaviyo-native-drag-and-drop-spec.md` — **READ BEFORE KLAVIYO API PUSH:** Native `SYSTEM_DRAGGABLE` templates, `content_type: "section"` Universal Content (`2026-10-15`), `content_color_type: "section"` 600px desktop framing, `asset_id` uploads, mobile-safe pills, and native multi-column `DYN-01` rules.
- `references/figma-eds-spec.md` — **READ BEFORE FIGMA EDS BUILD:** Plan/seat preflight, 4-page structure, `resize()`-before-`HEIGHT` text rule, clearing auto-layout white fills, and 1:1 Klaviyo parity.
- `references/klaviyo-hybrid-spec.md` — Klaviyo `USER_DRAGGABLE` Hybrid HTML regions, Outlook & dark-mode guidelines.
- `references/email-qa-auditor.md` — FlowCandy Email QA Auditor categories, severities, 102 KB logging, and CLI usage.
- `references/flowcandy-qa-checklists.md` — Implementation (Developer) and PM Quality Control checklists, split into automated HTML checks vs Manual Checks.
- `PROMPTS.md` (repo root) — Copy-paste Prompt Cookbook for styling from URL/Ads/Klaviyo MCP/Figma MCP, composing from the 100 blocks, and multi-client Klaviyo agency setups.

## Workflow 3 — FlowCandy Klaviyo Implementation & QA

Use this path for production client work:
1. Replace foundation URLs (`yourstore.example`) and gallery placeholder images with real brand URLs and Klaviyo CDN assets (`push-klaviyo.mjs --upload-image`).
2. Keep email-safe font fallbacks (`Georgia, serif` / `Arial, sans-serif`) and a compliance footer (`FTR-01` / `FTR-02` / `FTR-03` / `FTR-05`) with `{% unsubscribe_link %}`.
3. Keep dynamic coupons as `{% coupon_code 'NAME' %}` unless the campaign explicitly uses a static code.
4. Compile, lint, then run `qa-audit.mjs` in production mode. Do not push while Blockers remain.
5. After Klaviyo import/push, compare the rendered email to the approved design / design spec / brand tokens, including mobile.
6. Complete the Manual Checks in `references/flowcandy-qa-checklists.md` and log exact KB + finding IDs in ClickUp.
