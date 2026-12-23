# Titan Zero — public website

**Repository:** `Masterleeaus/Titan-zero-website`  
**Canonical domain:** https://titanzero.io  
**Platform:** [Titan Zero](https://titanzero.pro) — the only Titan Zero customer-facing business application  
**Master roadmap:** [Titan Zero #615](https://github.com/Masterleeaus/Titan-Zero/issues/615)  
**Website consolidation:** [#182](https://github.com/Masterleeaus/Titan-zero-website/issues/182)

## Product and domain boundaries

- **titanzero.io** is the public website: brand, product explanation, capability catalogue, approved pricing, acquisition, documentation, resources and support.
- **titanzero.pro** is the Titan Zero application entry point: registration, login, account recovery and authenticated workspace.
- **Titan Zero** is the one and only Titan Zero business application and source of truth for identity, companies, memberships, permissions, entitlements, business data, AI and integrations.
- **Scheduling & Enquiries Manager** is the first of five independent WordPress acquisition plugins. Its Free local booking must work independently; optional connected/hosted features use Titan Zero's tenant-bound APIs.
- **Sorted, Scheduled and Skilled** are donor/source repositories. Their retained capabilities are modules inside Titan Zero, not separately marketed applications, logins, subscriptions or deployment targets.
- **Synced, Agent Teams and Smart Tasks** are capabilities/modes inside Titan Zero, not standalone products.
- **Central and Logto** are not part of the target architecture. Do not advertise them as login, identity or platform services.

## Current product catalogue

Free Scheduling & Enquiries Manager provides independently usable local WordPress bookings, enquiries, customers, approved FAQ rules and deterministic Smart Tasks, with no Titan-funded hosted usage. Assistant and Team are the two paid Titan Zero upgrades, with Titan-managed AI by default and optional discounted BYOK AI. Communications remain customer-funded with direct provider billing; plugin-origin plans exclude voice and missed-call automation. Market the Business, Field and Customer role profiles as one application, including embedded/popup Customer Manager and installable PWA. Present the enquiry-to-payment journey, three genuine quote packages, flexible/standard/priority bookings and economically justified payment incentives. Only advertise verified capabilities and approved prices.

## Five-plugin WordPress acquisition suite

The [canonical suite specification](https://github.com/Masterleeaus/Titan-Zero/blob/main/docs/WORDPRESS_PLUGIN_SUITE.md) replaces the historical nine-plugin plan. Scheduling & Enquiries Manager ships first; four additional independently usable cleaning tools are planned, not advertised as released.

| Order | Product repository | Customer outcome |
| --- | --- | --- |
| 1 | [Scheduling & Enquiries Manager](https://github.com/Masterleeaus/Scheduling-Enquiries-Manager) | Bookings and enquiries |
| 2 | [Titan Quotes](https://github.com/Masterleeaus/Titan-Quotes) | Indicative cleaning estimates |
| 3 | [Titan Checklists](https://github.com/Masterleeaus/Titan-Checklists) | Cleaning inspections and evidence |
| 4 | [Titan Money](https://github.com/Masterleeaus/Titan-Money) | Manual billing and payment tracking |
| 5 | [Titan Safety](https://github.com/Masterleeaus/Titan-Safety) | Reviewed cleaning methods and safety references, subject to approval |

Each local tool is permanently free, independent of siblings and account. One optional shared connection provides native paid Titan Zero workflows; Scheduling upgrades include native quoting and payments without additional installs. Public copy must distinguish plans from released products, never promise funded usage or automatic trial access, and preserve approved pricing and consent. No separate plugin subscriptions or legacy nine-plugin catalogue. Source: [suite #1121](https://github.com/Masterleeaus/Titan-Zero/issues/1121).

## Approved pricing targets (AUD)

| Plan | Managed AI monthly | BYOK monthly | Managed annual | BYOK annual | AI budget policy |
|---|---:|---:|---:|---:|---:|
| Assistant | 99 | 79 | 990 | 790 | Mandatory owner company budget; managed internal ceiling |
| Team | 249 | 199 | 2490 | 1990 | Mandatory owner company budget; managed internal ceiling |

Founding monthly for first 12 months: Assistant 79 managed / 59 BYOK; Team 199 managed / 149 BYOK. Two paid tiers, funding choice, no bundled communications. Free remains local and uncapped. Both funding modes require owner-configured monthly company budgets and per-request limits; managed also requires an approved internal cost ceiling. No fixed included provider-cost allowance is approved. Canonical catalogue [#707](https://github.com/Masterleeaus/Titan-Zero/issues/707); logical quotas unchanged. Do not publish live checkout until GST, costs and billing are verified.

## What the public site should communicate

Present one integrated Titan Zero platform for service businesses. Explain capabilities as connected parts of one workflow:

- Business management: customers, properties, services, rate cards, quotes, jobs, field execution, evidence, invoices and payment status.
- Scheduling and dispatch: availability, calendars, bookings, recurring appointments, staff allocation, routes and rescheduling.
- Workforce: learning, assessments, verified competencies and eligibility.
- Communications and growth: inbox, voice/messaging, campaigns, reviews and customer engagement.
- AI workforce: reactive AI Assistant, proactive Agent Teams and deterministic/event-driven Smart Tasks.
- Website and lead capture: public pages, landing pages, enquiry capture and retained site-building tools where included in the approved Titan Zero roadmap.
- Connectors: customer-authorised external services through Titan Zero's per-company OAuth and credential vault.

The product catalogue must describe these as Titan Zero modules. Do not show six apps, four At.Work apps, separate app upgrade cards, or separate Sorted/Scheduled/Skilled product pages as active products. Legacy URLs may remain as redirects or explanatory migration pages where needed for SEO, but must not market retired products.

## Public website requirements

- Every platform/login/register/account CTA points to `https://titanzero.pro`.
- Canonical URLs, sitemap, robots, Open Graph, structured data and public support/contact links use `https://titanzero.io`.
- Keep the five WordPress acquisition tools clearly separate from the native platform, with Scheduling first; do not present it as another hosted business app.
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

Website implementation, SEO, accessibility, privacy, tools and deployment remain tracked in this repository. [Issue #182](https://github.com/Masterleeaus/Titan-zero-website/issues/182) owns the one-platform repositioning and full-site audit. Keep genuine website-specific issues here; platform product, identity, business-module and migration implementation belongs in [Titan Zero](https://github.com/Masterleeaus/Titan-Zero).

README and marketing copy are not implementation or deployment evidence. Do not close #182 until the public pages, navigation, metadata, generated routes, links, tests and live domain checks meet its acceptance criteria.
