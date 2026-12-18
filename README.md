# Titan Zero — public product and commercial specification

18 December 2026 · [Master roadmap #615](https://github.com/Masterleeaus/Titan-Zero/issues/615) · [Website #182](https://github.com/Masterleeaus/Titan-zero-website/issues/182)

**Titan Zero — from the first enquiry to the final payment.** One native conversational service-business platform at https://titanzero.pro; https://titanzero.io is the public marketing, pricing, resources and support website. Cleaning and related service industries first. No separate At.Work, Solo, Go, Hub, Command, Pro or Central/Logto products, logins or subscriptions. Business, Field and Customer are role profiles of one adaptive app. Direct customers do not need WordPress.

## Product offer
- Independent Free Scheduling & Enquiries Manager WordPress plugin: local bookings, enquiries, calendars, customers, approved FAQ and deterministic Smart Tasks, no account/remote licence, Titan-hosted inference, telemetry or artificial local caps. Not a trial. Existing local features stay unlocked.
- Paid Assistant: reactive cited knowledge/drafting, native authorised business workflows, hosted branded Customer Manager (website popup, embedded/full page, optional PWA). Team includes Assistant plus governed proactive specialist workforce. Both include native estimates/quotes, bookings/jobs, invoices/payments; no duplicate WordPress finance engine.
- Optional phone, email, SMS, WhatsApp and supported provider channels: customer-owned accounts/keys, direct billing, no included consumption or markup. Only claim available features verified in staging/production. Secure customer links without forced app installation; consent, identity, approvals, receipts and human handoff.
- Specialist task-based estimating, three genuine Budget/Standard/Professional packages, optional extras, recurring/reset pricing, flexible/standard/priority bookings when available, and economically justified payment incentives. Owner exception-first activity; field work/checklists; customer self-service. Market customer benefits, not agent counts or engine names.

## Approved commercial catalogue and publication
[Plugin #584](https://github.com/Masterleeaus/Scheduling-Enquiries-Manager/issues/584) and [Titan Zero #707](https://github.com/Masterleeaus/Titan-Zero/issues/707) are the sole approved pricing/quota authority. Current implementation targets: AUD $79/$199 per month Assistant/Team, $59/$149 founding for first 12 months, $790/$1,990 annual; confirm actual GST/renewal/add-on terms and live checkout before publication. Do not publish old per-app bands, free AI allowances, six/nine plugin offers, unlimited provider calls or unapproved price comparisons. Customer-owned provider charges are separate direct costs. Public catalogue remains fail-closed for paid checkout until activation verification.

## Site acceptance
One product hierarchy and native signup/login, verified Free install/download or honest availability, one two-upgrade comparison. Capability and industry pages replace old standalone app pages with appropriate redirects; preserve backlinks. Reconcile source and generated pages, JS/JSON, SEO metadata, sitemap, accessibility, mobile, support/status and legal disclosures. Keep free public tools independent and accurate. Verify installed plugin release and complete paid flagship separately; no feature claim based only on source. #182/#9/#5/#15/#17 own implementation. No production deploy from this specification.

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
