# Colleagues page design

## Intent

A separate page at `/colleagues` presenting what Naama offers fellow professionals: הדרכות, ייעוצים, סדנאות, למידת עמיתים. Success is a colleague contacting her.

Audience: speech therapists, students and new graduates, and other therapists. Not educators, not patients.

## Design

- Same header, footer, fonts, colors, doodles and scroll reveal as the homepage.
- Title, short intro and contact button; then three rows (ייעוצים; הדרכות; סדנאות ולמידת עמיתים), each with text beside one photo, alternating sides; then a closing line with a contact button.
- הדרכות shows three cropped photos side by side; the other services show one photo each.
- Each row has one line doodle beside its text.
- On phones each photo stacks with its text.
- Each photo is stored as `colleagues-<service>.webp` and has a Hebrew and English description.
- Contact buttons open the existing contact form. The form gains a "שירותים לעמיתים" topic, which also reaches the email Naama receives.
- A "לעמיתים" link in the main menu on every page.
- Own title, description, canonical URL and social preview, plus a sitemap entry.
- Hebrew and English text.
- ייעוצים are a paid service: the consulting therapist pays Naama. The text says so without a price.

## Non-goals

- No other homepage changes.
- No prices, dates, credentials or other facts Naama has not supplied.
- No booking or registration for workshops.

## Constraints

- Static export on Cloudflare Workers.
- Naama approves the drafted text before it goes live.

## Approaches

1. **Separate page from the site's existing pieces (picked).** Stays in step with the homepage.
2. Section on the homepage. Rejected: a separate page was requested, and the homepage addresses patients.
3. One-off page design. Rejected: it would drift from the rest of the site.

For images: one per service (picked), over a shared slideshow or a gallery, because the services are the point of the page.

## Left to the builder

Component boundaries, spacing, image crop and doodle choice.
