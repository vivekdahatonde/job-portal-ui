---
paths:
  - "src/services/**"
  - "src/context/**"
  - "src/contexts/**"
  - "src/data/**"
description: Data flow, state management, and localStorage conventions
---

# Data Layer Rules

## Context Architecture

Two layers of React Context exist — keep them separate:

- `src/context/` — Core runtime state:
  - `AuthContext` — authentication, dummy users, localStorage persistence
  - `JobContext` — applications, saved jobs, employer CRUD
  - `ThemeContext` — dark/light mode toggle
  - `ConsentContext` — cookie/storage consent
- `src/contexts/` — Data-fetching with caching:
  - `JobsDataContext` — cached job list with a 5-minute TTL
  - `CompaniesContext` — company list

The provider nesting order is in the architecture rule.

## Service Layer Rules

- All async service functions must call `delay()` from `src/utils/delay.js` to simulate latency.
- Page components must NOT fetch data directly — use services in `src/services/`.
- Mock data originates from `src/data/mockData.js`.

## localStorage Key Patterns

| Key                        | What it stores                              |
| -------------------------- | ------------------------------------------- |
| `jobPortalUser`            | Currently logged-in user object             |
| `authToken`                | Session auth token                          |
| `registeredUsers`          | All registered user accounts                |
| `globalPostedJobs`         | All employer-posted jobs                    |
| `jobApplications_{userId}` | Applications submitted by a user            |
| `savedJobIds_{userId}`     | Jobs saved/bookmarked by a user             |
| `userProfile_{userId}`     | Job seeker's profile                        |
| `postedJobs_{userId}`      | Jobs posted by an employer                  |
| `allApplications_{userId}` | Employer's application list                 |
| `globalApplications`       | Shared application list used by `JobContext` |
| `contactMessages`          | Contact form submissions                    |
| `companiesOverrides`       | Admin company edits (written, never read)   |
| `deletedCompanyIds`        | Admin company deletions (written, never read) |
| `cookieConsent`            | Consent choice                              |
| `job-portal-theme`         | Theme preference                            |

`JobContext` still reads `appliedJobs_{userId}` and `savedJobs_{userId}` as fallbacks. Nothing writes them — do not use them in new code.

The `{userId}` suffix is always the logged-in user's ID — never omit it for user-specific keys.
