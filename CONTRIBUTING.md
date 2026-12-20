# Contributing to Email Design System

Thank you for contributing to the open-source Email Design System (built by Will Evans at FlowCandy)!

## What Makes a Great Contribution
- **New modular blocks** that solve real ecommerce or newsletter layout needs while staying Outlook-safe, dark-mode resilient, and editable in Klaviyo's drag-and-drop editor.
- **CRM export adapters** (e.g., Omnisend, Mailchimp `mc:edit`, HubSpot HubL `dnd_area`).
- **Accessibility, dark-mode, or script improvements.**

## Block Standards
Every block in `skills/email-design-system/blocks/` should:
1. Use a unique 1:1 ID (`CATEGORY-NN`, e.g., `HERO-06`, `PROD-06`) matching `blocks/manifest.json`.
2. Use table-based, 600px max-width markup with `role="presentation"` on layout tables and `<!--[if mso]>` ghost tables for multi-column layouts.
3. Wrap marketer-editable zones inside valid Klaviyo Hybrid attributes:
   - `<td data-klaviyo-region="true" data-klaviyo-region-width-pixels="600">`
   - `<div class="klaviyo-block klaviyo-text-block">...</div>` or `klaviyo-image-block`
4. Use token placeholders (`{{tokens.*}}`) instead of hardcoded brand colors or fonts.
5. Pass `npm test`.

## Local Development
```bash
# Rebuild the gallery bundle
npm run build:all

# Verify all modular blocks
npm run lint:all

# Run FlowCandy QA auditor tests
npm run test:qa

# Audit a built email
npm run qa -- ./output/email.html --mode eds

# Run full check
npm test
```
