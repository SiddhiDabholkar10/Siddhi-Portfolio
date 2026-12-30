---
date: '2026-07-30'
title: 'Product Engineer'
company: 'Helios Healthcare Advisors'
tab: 'Helios Healthcare Advisors'
location: 'Chicago, IL'
range: 'July 2026 - Current'
url: 'https://helioshca.com/about/'
tech:
  - Python
  - Flask
  - PostgreSQL
  - Redis
  - React
  - TanStack Query
  - Vitest
  - GitHub Actions
  - Docker
  - Render
  - Slack
  - ClickUp
---

- **Rebuilt the facility monitoring feature end to end** in Flask, PostgreSQL and React. It compares each new Medicare (CMS) data release with what the user last reviewed and marks every nursing home as Stable, Improved, Updates Detected or Elevated Risk.
- **Cut a PostgreSQL query from 53 seconds to 29 milliseconds.** I traced a slow facility page from React to the API to the database, then added composite indexes on tables partitioned by year. Loading each tab's data only when it's opened also **cut API calls per visit from about 20 to 8**.
- **Built a Python ETL pipeline for Medicare cost reports** from about 12,000 nursing homes a year. It reconciles two versions of the government form into one PostgreSQL record per facility per year, with **12 automated validation checks**.
- **Added monitoring to a nightly ETL job** that loads 12 CMS datasets, with run history, schema change detection, a React **admin dashboard and Slack alerts** that fire only when something changes or fails.
- **Refactored a 1,780-line React context down to 378 lines**, which cut unnecessary re-renders and made the code safer to change. I wrote Vitest tests before each change and set up GitHub Actions to run the full suite on every pull request.
