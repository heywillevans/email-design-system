# FlowCandy Implementation & QA Checklists

These checklists mirror FlowCandy's ClickUp Implementation (Developer) and Quality Control (PM) SOPs, adapted for this Email Design System. Automated HTML checks live in `scripts/qa-audit.mjs`. Items that require Klaviyo, inbox tools, or human review stay **Manual Check**.

Design-parity reviews compare the Klaviyo email to the **approved design / design spec / brand tokens** (font size, spacing, padding, copy, and imagery).

---

## 1. Implementation (Developer)

**Summary:** Implement emails at a high level to meet client quality expectations and ensure all technical functions work as they should.

**Ideal outcome:** Cohesive with the approved design, all links, coupons, and dynamic feeds functioning correctly; close to pixel perfect so QC needs minimal fixes.

| # | Checklist item | How to verify |
| :--- | :--- | :--- |
| 1 | Confirm production assets (logo PNG, product photography) are ready and uploaded to Klaviyo CDN | Manual + `QA-ASSET` |
| 2 | Review campaign documentation | Manual Check |
| 3 | Refresh on the client CSR and website | Manual Check |
| 4 | Implement the email in Klaviyo | Manual Check |
| 5 | Confirm the Klaviyo email matches the approved design / design spec / brand tokens (font size, spacing, padding) | Manual Check |
| 6 | Check alt text | `QA-ALT` + Manual Check |
| 7 | Check that all links work | `QA-LINK` + live Manual Check |
| 8 | Check that dynamic feeds populate correctly | `QA-KLAVIYO` syntax + live Manual Check |
| 9 | Check that the coupon is set up correctly and works (static vs dynamic) | `QA-KLAVIYO` + live Manual Check |
| 10 | Double-check the Klaviyo mobile version (layout, links, approved copy) | `QA-MOBILE` + Manual Check |
| 11 | Check email size and document the exact KB (Gmail clips at 102 KB) | `QA-SIZE` |
| 12 | Preview in Email on Acid for desktop and mobile formatting | Manual Check |
| 13 | If Email on Acid shows Outlook issues, fix them with Outlook-safe code / VML / tables | `QA-OUTLOOK` + Manual Check |
| 14 | Notify PM | Manual Check |

---

## 2. Quality Control (PM)

**Summary:** Catch major errors and fix email code mistakes or rendering problems before client testing, final approval, and scheduling.

**Ideal outcome:** Every point below is checked and major issues are flagged so the campaign sends with no technical or creative errors.

| # | Checklist item | How to verify |
| :--- | :--- | :--- |
| 1 | Refresh on the client CSR/Playbook and website | Manual Check |
| 2 | Check from name and address | Manual Check |
| 3 | Check subject line | Manual Check |
| 4 | Check preview text | Manual Check |
| 5 | Review the email at a high level for anything obvious | Manual Check |
| 6 | Check grammar throughout the email | Manual Check |
| 7 | Check all links (CTAs, hero, embedded copy, navigation, product blocks) | `QA-LINK` + Manual Check |
| 8 | Check alt text / preview text for each image | `QA-ALT` + Manual Check |
| 9 | Check that the coupon works and is set up correctly (static vs dynamic) | `QA-KLAVIYO` + Manual Check |
| 10 | Confirm the Klaviyo version matches the approved design / design spec / brand tokens | Manual Check |
| 11 | Double-check the mobile version (layout, links, correct copy) | Manual Check |
| 12 | Confirm UTMs are on and Smart Sending is turned off if necessary | `QA-LINK` UTM warning + Manual Check |
| 13 | Double-check the segment and notify the Success Manager if something is unclear | Manual Check |
| 14 | Re-open the implementation task and tell the developer about anything that needs fixing | Manual Check |
| 15 | Close the task only after QC has been done on any fixes | Manual Check |

---

## 3. ClickUp logging format

Paste the auditor summary, then list remaining Manual Checks:

```text
QA Result: PASS/FAIL
HTML size: 31.79 KB (32551 bytes)
Blockers: 0
Warnings: 2
Manual Checks remaining: from name, subject, preview text, Email on Acid, UTMs, Smart Sending, segment
```

Use the auditor finding IDs (`QA-SIZE-001`, `QA-ALT-002`, `QA-MANUAL-014`) in comments so Implementation and QC stay aligned.
