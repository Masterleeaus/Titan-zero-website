# Titan Zero — public website

**Repository:** `Masterleeaus/Titan-zero-website`  
**Canonical domain:** https://titanzero.io  
**Platform:** [Supercharged](https://titanzero.pro) — the only Titan Zero customer-facing business application  
**Master roadmap:** [Supercharged #615](https://github.com/Masterleeaus/Supercharged/issues/615)  
**Website consolidation:** [#182](https://github.com/Masterleeaus/Titan-zero-website/issues/182)

## Product and domain boundaries

- **titanzero.io** is the public website: brand, product explanation, capability catalogue, approved pricing, acquisition, documentation, resources and support.
- **titanzero.pro** is the Supercharged application entry point: registration, login, account recovery and authenticated workspace.
- **Supercharged** is the one and only Titan Zero business application and source of truth for identity, companies, memberships, permissions, entitlements, business data, AI and integrations.
- **Front Desk** remains the WordPress plugin and distribution channel. Its Free local booking must work independently; optional connected/hosted features use Supercharged's tenant-bound APIs.
- **Sorted, Scheduled and Skilled** are donor/source repositories. Their retained capabilities are modules inside Supercharged, not separately marketed applications, logins, subscriptions or deployment targets.
- **Synced, Agent Teams and Smart Tasks** are capabilities/modes inside Supercharged, not standalone products.
- **Central and Logto** are not part of the target architecture. Do not advertise them as login, identity or platform services.

## What the public site should communicate

Present one integrated Supercharged platform for service businesses. Explain capabilities as connected parts of one workflow:

- Business management: customers, properties, services, rate cards, quotes, jobs, field execution, evidence, invoices and payment status.
- Scheduling and dispatch: availability, calendars, bookings, recurring appointments, staff allocation, routes and rescheduling.
- Workforce: learning, assessments, verified competencies and eligibility.
- Communications and growth: inbox, voice/messaging, campaigns, reviews and customer engagement.
- AI workforce: reactive AI Assistant, proactive Agent Teams and deterministic/event-driven Smart Tasks.
- Website and lead capture: public pages, landing pages, enquiry capture and retained site-building tools where included in the approved Supercharged roadmap.
- Connectors: customer-authorised external services through Supercharged's per-company OAuth and credential vault.

The product catalogue must describe these as Supercharged modules. Do not show six apps, four At.Work apps, separate app upgrade cards, or separate Sorted/Scheduled/Skilled product pages as active products. Legacy URLs may remain as redirects or explanatory migration pages where needed for SEO, but must not market retired products.

## Public website requirements

- Every platform/login/register/account CTA points to `https://titanzero.pro`.
- Canonical URLs, sitemap, robots, Open Graph, structured data and public support/contact links use `https://titanzero.io`.
- Keep Front Desk clearly separate as the WordPress plugin/distribution channel; do not present it as another hosted business app.
- Only publish pricing, availability, release status and provider claims that have been approved and verified.
- Clearly distinguish planned, in-development, locally shipped, hosted and production-deployed capabilities.
- Remove Central/Logto login claims and old multi-app subscription/upgrade claims.
- Preserve accessibility, privacy, consent, calculator accuracy, SEO and existing safe legacy redirects.

## Source and publishing workflow

This is a static HTML/CSS/JavaScript website. Update canonical source pages and shared assets, then synchronize generated clean-route copies using the repository's publishing tools. Do not hand-edit generated copies independently.

Before release, follow [docs/PUBLISHING.md](docs/PUBLISHING.md), run the site gate and applicable tests, inspect source/published parity, and verify the actual host:

```bash
node scripts/site-gate.mjs sync
node scripts/site-gate.mjs check
node --test tests/break-even.test.mjs tests/tools-handoff-privacy.test.mjs
```

A passing source check is not proof that DNS, HTTPS, redirects or deployed pages are correct. Verify both domains independently before claiming launch readiness.

## Delivery tracking

Website implementation, SEO, accessibility, privacy, tools and deployment remain tracked in this repository. [Issue #182](https://github.com/Masterleeaus/Titan-zero-website/issues/182) owns the one-platform repositioning and full-site audit. Keep genuine website-specific issues here; platform product, identity, business-module and migration implementation belongs in [Supercharged](https://github.com/Masterleeaus/Supercharged).

README and marketing copy are not implementation or deployment evidence. Do not close #182 until the public pages, navigation, metadata, generated routes, links, tests and live domain checks meet its acceptance criteria.
