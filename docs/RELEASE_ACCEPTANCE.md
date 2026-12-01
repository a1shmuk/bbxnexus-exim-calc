# Release acceptance — v1.0.0-beta.1 candidate

**Local technical acceptance: PASS for the documented manual-estimate beta scope. Public publication: approved by the maintainer on 2026-12-01; final local privacy checks completed.** This is not stable v1.0.0. No independent security certification, full WCAG conformance, universal customs compliance or real-commercial validation is claimed.

| Gate | Status | Evidence and limitation |
|---|---|---|
| Baseline and regression | PASS | Phase 4 snapshot hash matched; 195/195 tests pass including the original 190 |
| Calculation and country scope | PASS WITH LIMITATIONS | Fictional references and engine matrices pass. Nine country-specific models are narrow manual estimates; all other routes use manual amounts. Tariff classification, exceptions, recovery and most statutory rounding remain user responsibilities |
| Browser workflows and offline | PASS | Final unchanged standalone passed all listed Chromium, Firefox and WebKit suites, including monitored offline flows; other clients are not exhaustively covered |
| English/Marathi | PASS WITH LIMITATIONS | Nine-destination visible-label audit and targeted dynamic, ARIA and print tests; user text, native browser controls and unexpected technical messages may use their original language |
| Keyboard and accessibility | PASS WITH LIMITATIONS | Direct keyboard checks plus three-engine focus/ARIA and selected Chromium axe checks. Narrator spoken output unavailable for verification; no WCAG conformance claim |
| Security and privacy engineering | PASS WITH LIMITATIONS | Local adversarial tests, no runtime npm dependencies, pinned CI actions and staged secret-pattern scans. No third-party certification; final inventory and common secret-pattern checks completed |
| First-time usability | LIMITATION | Quick mode has a long mobile page and has not been tested with first-time traders |
| Real commercial validation | PENDING EXTERNAL EVIDENCE | Approved real quotation data unavailable. Not treated as a technical beta blocker under the expressly limited fictional/manual-estimate scope |
| Licence | PASS | Project: MIT, Copyright (c) 2026 Abhishek Deshmukh. Bundled CLDR region data: Unicode-3.0 notice included |
| GitHub identity | PASS | Local CLI identity `a1shmuk`; unauthorized connector not used |
| Maintainer approval and final privacy | APPROVED / LOCAL CHECKS PASS | Abhishek Deshmukh authorized publication on 2026-12-01 subject to privacy checks; the final [STAGED_INVENTORY.md](STAGED_INVENTORY.md), fictional fixtures, screenshots and code were locally reviewed and scanned |
| GitHub repository, CI, Pages, prerelease | VERIFY REMOTELY | Actual publication and deployment status must be checked against GitHub; this candidate does not assert success in advance |

See [TEST_REPORT.md](TEST_REPORT.md), [SECURITY_AUDIT.md](SECURITY_AUDIT.md), [COUNTRY_SUPPORT.md](COUNTRY_SUPPORT.md) and [QUICK_USABILITY_REVIEW.md](QUICK_USABILITY_REVIEW.md).
