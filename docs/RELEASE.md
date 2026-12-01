# BBXNexus EXIM Calc v0.2.0 — verification and analysis

**Historical baseline report.** Later development changes and current evidence are recorded in [TEST_REPORT.md](TEST_REPORT.md) and [RELEASE_ACCEPTANCE.md](RELEASE_ACCEPTANCE.md); statements below describe the earlier build only.

Brand-only revision: application name, repository slug, generated offline filename, documentation and CI updated. Calculation modules are unchanged. Browser report below is from the previous build; see browser-test-results.txt for its original status.

## Verified in this environment

- Node 22.16.0: 101 automated tests passed, 0 failed (99 existing tests plus 2 branding tests). All original 27 regression cases retained (unsupported corridor/term case updated to current scope). 22 cross-matrix test groups evaluate 264 valid combinations (2 corridors × 11 terms × 12 payment formats) in addition to individual scenarios and edge cases.
- All 11 Incoterms for both directions with fictional rates; maritime terms reject air; insurance requirement; DDP avoids double counting and blocks circular customs valuation; DPU unloading; separate India duty layers; supplier cap; partial values; invalid FX; exact decimal arithmetic.
- Payment tests include advance/balance, explicit finance, seller/buyer split, custom installments, invalid percentages, missing finance.
- Offline HTML built from the same modules; inlined script parsed and four engine outputs match modular source in Node VM. This is not an actual browser UI test.
- Browser smoke attempted: managed Chromium blocks localhost with ERR_BLOCKED_BY_ADMINISTRATOR. Browser rendering, keyboard interactions, file:// opening, mobile overflow, language toggle and actual print workflow NOT verified here. Re-run tests/browser_smoke.py and manually open offline HTML on the maintainer's browser.
- Static server HTTP asset checks and SHA-256 manifest generated separately; see report.

## Limitations and next work

- Quick mode collapses advanced fields and compacts cost cards. No measured UX time or real user acceptance yet. Main controls bilingual; some technical UI strings remain English. No persistence/import/export of quote JSON through UI yet.
- All terms supported as **indicative manual estimate**; some costs depend on exact terminal/loading/named delivery point/contract; template not legal determination. DDP manual customs value only. CIF/CIP insurance cost required; coverage not verified. No automatic carrier or insurance quotes. Inland waterway mode not separate.
- 12 payment formats including custom 2–20 installment rows; not a full banking instrument engine. Bank fees, funding principal, interest rate and timing manual; no automatic interest calculation from outstanding cashflow, credit risk or actual bank terms. Semantic duplicate expenses require human review. Rounded installment display may need final minor-unit reconciliation.
- India SWS model assumes rate on BCD, not every special levy or exemption. Other duty and cess are manually entered. No verified classification, tax recovery, actual trade eligibility or real commercial validation. Other corridors unsupported, no global feed.
- Next gate: local browser and mobile acceptance, then one anonymized real quote for each direction and reconcile customs/payment assumptions; only then publish if owner accepts MIT terms. v0.3 additional corridors not implemented.
