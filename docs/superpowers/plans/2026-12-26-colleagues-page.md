# Colleagues Page Implementation Plan

**Goal:** Add `/colleagues`, presenting Naama's services for fellow professionals.

**Architecture:** A static route that reuses the site header, footer, buttons, doodles and reveal hook. One new component renders a service row with its photos.

**Spec:** `docs/superpowers/specs/2026-12-26-colleagues-page-design.md`

## Global Constraints

- Hebrew and English copy; no invented facts.
- Homepage changes limited to the menu link and the form topic.
- Not committed or deployed without the user's say-so.

## Review Focus

- Section links in the menu must lead back to the homepage from `/colleagues`.
- Every photo path must point to an existing file.
- The form opened from this page must preselect the colleagues topic; elsewhere it stays on the introductory conversation.
- The worker must accept the new topic, or the form fails on submit.
- Social previews must describe this page, not the homepage.

## Tasks

- [x] **1. Form topic.** Add `colleagues` before `other` in `translations/*.json`, `ContactDialog.jsx` and `worker/index.js`. `ContactDialog` takes `defaultTopic = 'intro'`; `SiteFooter` takes `contactTopic` and passes it on.
- [x] **2. Menu.** Add `nav.colleagues` linking to `/colleagues`. Rename the Header prop `bookingPage` to `subPage`, since two pages now use it.
- [x] **3. Service row.** `components/ColleagueService`: `{ title, description, doodle, photos: [{ src, alt, position, ratio? }] }`; several photos show side by side.
- [x] **4. Page.** `app/colleagues/page.jsx` (metadata), `ColleaguesPage.jsx` and its styles; sitemap entry.
- [x] **5. Verify.** `npm test` and `npm run build`; `out/colleagues.html` exists with its own title and canonical URL.
