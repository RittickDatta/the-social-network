# Product backlog — draft
INFRA-001 is complete. Confirm dependencies and readiness for the remaining stories against the repository.

The agreed first five stories are INFRA-001, INFRA-002, INFRA-003, AUTH-001, and AUTH-002, in that order. INFRA-002 is next for refinement. Each remaining story requires its own plan and approval. Resolve open decisions during refinement of the affected story.

| ID | Story | Dependencies |
|---|---|---|
| INFRA-001 | Monorepo setup | Completed and verified in [PR #1](https://github.com/RittickDatta/the-social-network/pull/1). |
| INFRA-002 | Database and Redis | INFRA-001 satisfied. Next for refinement. |
| INFRA-003 | CI and test harness | INFRA-001, INFRA-002 |
| AUTH-001 | Registration | INFRA-002, INFRA-003 |
| AUTH-002 | Email verification | AUTH-001 |
| AUTH-003 | Twilio phone verification | AUTH-001 |
| AUTH-004 | Email/password login | AUTH-001 |
| AUTH-005 | Session management | AUTH-004 |
| AUTH-006 | Logout and revoke | AUTH-005 |
| AUTH-007 | Email recovery | AUTH-002, AUTH-005 |
| AUTH-008 | SMS recovery | AUTH-003, AUTH-005 |
| AUTH-009 | Post-reset login | AUTH-008, AUTH-004 |
| AUTH-010 | Trusted device enrollment | AUTH-005 |
| AUTH-011 | Device authentication | AUTH-010 |
| AUTH-012 | Device management | AUTH-010 |
| AUTH-013 | Risk assessment | AUTH-005 |
| AUTH-014 | Step-up SMS | AUTH-013, AUTH-003 |
| AUTH-015 | Duplicate phone support | AUTH-001 |
| AUTH-016 | Auth rate limits | AUTH-001 |
| AUTH-017 | Change contacts/password | AUTH-005, AUTH-003 |
| AUTH-018 | Security dashboard | AUTH-012 |
| AUTH-019 | Auth security suite | AUTH-014, AUTH-017 |
| ACCESS-001 | Central free platform access policy | AUTH-002, AUTH-003, AUTH-005 |
| PROFILE-001 | Minimal onboarding | ACCESS-001 |
| PROFILE-002 | Profile editing and completion | PROFILE-001 |
| PROFILE-003 | Completion reminders | PROFILE-002 |
| GEO-001 | Geographical discovery | PROFILE-001 |
| SOCIAL-001 | Friendship requests | PROFILE-001 |
| MEDIA-001 | Authorized photo uploads | ACCESS-001 |
| MEDIA-002 | Photo processing and delivery | MEDIA-001 |
| POST-001 | Text and photo posts | MEDIA-002, SOCIAL-001 |
| POST-002 | Friend and location tags | POST-001 |
| POST-003 | Feed and bookmarks | POST-001 |
| POST-004 | Comments and reactions | POST-001 |
| MSG-001 | Asynchronous friend inbox | SOCIAL-001 |
| SAFE-001 | Blocking and privacy controls | PROFILE-001 |
| SAFE-002 | Reports and moderation | POST-001, MSG-001, SAFE-001 |
| OPS-001 | Release readiness | SAFE-002, POST-004, PROFILE-003, GEO-001, AUTH-019, POST-002, POST-003 |

## Later candidates
Hashtags, archive/search, travel, advanced privacy, passkeys as approved; billing only after explicit approval. Safety requirements apply throughout, not only SAFE stories. Dependencies are draft and must be refined; implement block/visibility primitives before exposing social endpoints.

## Security dependency gaps

Resolve these draft dependency gaps before implementing the affected stories. During refinement, identify which story delivers each prerequisite and include negative authorization tests.

- **ACCESS-001 and PROFILE-001.** Define how a verified account reaches onboarding while age and active-profile checks still restrict social capabilities. Specify restricted routes, handling for underage accounts, and tests for bypass through alternate routes.
- **SAFE-001 and social endpoints.** The table omits SAFE-001 prerequisites for GEO-001, SOCIAL-001, MEDIA-002 delivery, POST-001 through POST-004, and MSG-001. Agree where shared block and visibility primitives land so the applicable server-side checks are available in each affected story. Cover blocked discovery, friendship actions and sends, private media and posts, and tags that must preserve the original audience.
- **AUTH-001 and later rate limiting and conflict support.** AUTH-016 and AUTH-015 depend on registration. Define the baseline throttling, anti-enumeration, and safe support response AUTH-001 needs before implementation, including how later stories extend those protections.
