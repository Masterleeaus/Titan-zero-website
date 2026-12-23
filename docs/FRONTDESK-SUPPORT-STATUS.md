# Scheduling & Enquiries Manager documentation and status (issue #14)

Status aligned to current product sources on 2026-12-23. This file is the status record. All topics now live on one route, `/frontdesk-docs/`. Rows marked Open still need the plugin or billing work.

Plan descriptions: `assets/upgrade-catalogue.json`. Do not list price or availability unless verified against Titan Zero.

| Topic | Where it is covered now | Public route | Status |
|---|---|---|---|
| Free installation | Documentation page and support link | `/frontdesk-docs/#install` | Plugin is not on WordPress.org. Download comes from support. |
| Plugin compatibility and upgrades | Own page, linked from the hub and footer | `/frontdesk-compatibility/` (overview: `/frontdesk-docs/#compatibility`) | Published. Checked against released version 3.0.128. Not on WordPress.org. |
| Hosted AI Assistant opt-in | Documentation page | `/frontdesk-docs/#assistant` | In development. Not available to buy. |
| Agent Team permissions | Documentation page | `/frontdesk-docs/#agent-team` | In development. Not available to buy. |
| Privacy and consent | Own page, linked from the hub and footer | `/frontdesk-privacy/` (overview: `/frontdesk-docs/#privacy`) | Published. Checked against version 3.0.128. Consent for hosted AI is described, not yet built. |
| Data ownership, export and ending | Hub FAQ, built from `assets/frontdesk-content.json` (issue #8) | `/frontdesk/` | Partly covered. No export tool is described. Removal behaviour is not described. |
| Billing cancellation | Own page, linked from the hub and footer | `/frontdesk-billing/` (overview: `/frontdesk-docs/#billing`) | Published. Says no billing is live. Terms are drafts pending legal review. |
| Troubleshooting | Own page, linked from the hub and footer | `/frontdesk-troubleshooting/` (overview: `/frontdesk-docs/#troubleshooting`) | Published. Checked against version 3.0.128. |
| Service status | Own page, linked from the hub and footer | `/frontdesk-status/` (overview: `/frontdesk-docs/#status`) | Published. States that no status page exists and that hosted services are not live. |

Per-topic routes (issue #91): each page links to `/support/`, and each is linked from `/frontdesk/` and the footer. `/frontdesk-docs/` remains the overview.

Rules for any page in this set:
- Use the canonical support URL `/support/` for help.
- Do not link to a WordPress.org listing or a checkout until each one exists.
- Prices come only from `assets/upgrade-catalogue.json`.

Follow-up: see the issue comment for issue #14 for the list of routes to build.
