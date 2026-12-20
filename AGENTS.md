# AGENTS.md

This repository is an open-source **Email Design System (EDS)** built by **Will Evans** (**FlowCandy**) — a modular library of **100 Klaviyo drag-and-drop (`USER_DRAGGABLE`) email blocks across 16 categories** and 5 atomic primitives that you bring your own Brand DNA to.

## Repo Map
- `skills/email-design-system/SKILL.md` — Primary agent instructions for picking blocks, layering Brand DNA tokens, and exporting to Klaviyo.
- `skills/email-design-system/blocks/` — 100 canonical modular HTML blocks (`HDR-01`..`SUP-02`, including `DYN-05`, `DYN-06`, `SUB-03`, `RET-14`), 5 atoms, `_shell.html`, and `manifest.json`.
- `skills/email-design-system/tokens/` — Neutral `default-tokens.json` and `brand-dna.template.md`.
- `skills/email-design-system/references/` — `brand-rules-and-dna.md` (Bring Your Own Brand guide), `klaviyo-native-drag-and-drop-spec.md` (native `SYSTEM_DRAGGABLE` & `section` Universal Content rules for API `2026-10-15`), `figma-eds-spec.md` (Figma EDS staging & Plugin API guardrails), `klaviyo-hybrid-spec.md`, `email-qa-auditor.md`, and `flowcandy-qa-checklists.md`.
- `skills/email-design-system/scripts/` — Zero-dependency Node CLI tools (`build-email.mjs`, `lint-email.mjs`, `lint-all.mjs`, `qa-audit.mjs`, `build-gallery.mjs`, `render-preview.mjs`, `push-klaviyo.mjs`).
- `tests/` — QA auditor fixtures and `qa-audit.test.mjs`.
- `PROMPTS.md` — Copy-paste Prompt Cookbook for styling from your URL, Meta Ad Library, Klaviyo MCP, and Figma MCP, composing from the 100 blocks, and multi-client Klaviyo agency setups.
- `docs/` — Static GitHub Pages interactive 100-block gallery (`docs/index.html`) and preview images for every block (`docs/assets/blocks/*.png`).

## Verification Before Any Commit
Run `npm test` to rebuild `docs/gallery-data.js`, verify all 100 modular blocks compile cleanly and pass HTML/Outlook/Klaviyo Hybrid checks, and run the Email QA Auditor tests.
