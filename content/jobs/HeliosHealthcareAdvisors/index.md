---
date: '2026-07-30'
title: 'Product Engineer'
company: 'Helios Healthcare Advisors'
tab: 'Helios'
location: 'Chicago, IL'
range: 'July 2026 - Current'
url: 'https://helioshca.com/about/'
---

_Advisory firm for healthcare mergers and acquisitions. I work on its new platform for evaluating nursing homes._

- **Built an early-warning feature for nursing homes.** Each time new Medicare data is published, it shows what changed at a facility and whether the change is a real risk, an improvement or nothing to worry about.
- **Cut a key data lookup from 53 seconds to under 0.1 seconds.** Parts of the nursing home profile page were timing out because the database read through years of records to find one facility. I added an index so it goes straight to the right one, and made the page load only the section being viewed, cutting requests per visit from about 20 to 8.
- **Made government financial reports comparable.** I built a process that takes yearly filings from about 12,000 nursing homes and produces one clean record per home per year, with 12 automatic accuracy checks.
- **Made data problems visible.** I added a dashboard and alerts to the nightly data update, so the team hears about a problem when something changes instead of getting the same email every night.
- **Made the product safer to change.** I simplified the most tangled part of the application, cutting it by almost 80%, and set up automatic tests that run on every proposed change.

**Stack:** Python, Flask, PostgreSQL, Redis, React, TanStack Query, Vitest, GitHub Actions
