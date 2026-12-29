---
name: browser-qa-verifier
description: End-to-end live browser verification protocol for web apps covering console error audits, interactive flows, modal focus/scroll locks, dual-theme checks, and mobile overflow testing.
version: 1.0.0
tags: [qa, browser-testing, accessibility, frontend]
---

# Browser QA Verifier

## When to Use

Activate this skill immediately after deploying UI changes to verify that the live rendered page behaves correctly for real visitors before reporting completion.

## Workflow

1. **Fresh Load & Asset Audit**
   - Open the live URL with cache bypassed and confirm updated CSS/JS query strings actually loaded with HTTP `200`.
   - Record all uncaught JavaScript errors and broken images (`img.naturalWidth === 0`).

2. **Interactive State Verification**
   - Exercise every newly added or modified flow: filters, search inputs, modals (open via primary button, close via button/backdrop/`Esc`), copy buttons, and view switches.
   - Verify non-destructive flows only — never submit real production contact/admin forms or mutate live user data during QA.

3. **Visual & Theme Inspection**
   - Inspect rendered screenshots in both Light Mode and Dark Mode to catch low-contrast text, overlapping badges, clipped diacritics, or broken aspect ratios.

4. **Responsive Layout Verification**
   - Check desktop (`1440×900`) and mobile (`390×844`) viewports for horizontal overflow, stacked button ergonomics, and readable card density.

## Verification Checklist

- [ ] Zero uncaught console errors or broken `<img>` elements on the page.
- [ ] All interactive controls trigger expected state transitions and leave background scroll properly restored on close.
- [ ] Both Light and Dark modes pass visual contrast inspection.
- [ ] Final live screenshot visually confirms the deployed UI matches the specification.
