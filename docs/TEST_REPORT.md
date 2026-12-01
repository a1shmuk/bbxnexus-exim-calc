# Final local test report — v1.0.0-beta.1 candidate

Date: 2026-12-01. Phase 4 snapshot SHA-256 matched `76844824d043d5a08bc4d0e10d9b81b39489975093002a0d3c0e4d9b2e04d863`. All examples and evidence are fictional.

## Automated and calculation tests

- Baseline: 190/190 Node tests passed before this closure. Final: **195 tests passed, 0 failed, 0 skipped**, including those 190. See [final-test-results.txt](final-test-results.txt).
- The original fictional reference calculations, quotation persistence and schema migration, JSON/CSV validation, CSV formula protection, cash-flow financing, negative/numeric inputs, corruption and quota handling, server path escapes and offline engine parity remain covered. Nine limited destination models and generic manual mode exercise 11 Incoterms × 12 payment methods in engine combination loops; these are not reported as separate test cases.
- New regression tests cover dynamic Marathi payment/FX diagnostics, current versus pseudo/deprecated region codes, and recovery of previously saved legacy region codes while rejecting them for calculations. Separate browser tests cover keyboard focus after re-render and dynamic country-dependent Marathi labels.

## Final unchanged browser build

[final-browser-results.txt](final-browser-results.txt) records the same standalone SHA-256 before and after the suite: `78a224f8fd3ebf0d282e6ca16b238f0f23aa70b66c796dc2c5e7b370974f3e31`. Chromium, Firefox and WebKit each passed 24 engine-specific scripted suites and eight offline workflow suites. These cover individual Incoterms and payment formats, country and currency switching, save/edit/reopen/rename/duplicate/delete, comparisons, JSON and CSV, financing, translation, accessibility names and no unexpected requests in monitored offline flows. Four additional Chromium-specific suites cover XSS, keyboard, selected axe rules and print. This is risk-based browser coverage, not every possible cross-product of inputs or every browser client.

The optional Python Playwright/Chromium smoke also passed: [final-python-smoke-results.txt](final-python-smoke-results.txt). Its first attempt failed because the historical test did not accept the application's unsaved-changes confirmation; the test handler was corrected without weakening the application's confirmation. The earlier incomplete attempts are retained as evidence, not counted as passing runs.

## Translation, usability and accessibility

A local audit of visible Marathi labels, controls and selected values across the nine country destinations and other modes found no remaining candidate English UI strings in that audit. Dynamic payment, FX, country-specific labels, source links, ARIA labels and printed output have targeted regressions. User-entered text, browser-native controls and unexpected technical messages may remain in their original language; this is not a claim of linguistic certification.

A direct keyboard walk verified the top controls, quick calculation, a changed customs selector and dispatch country, retained focus and movement to the next field. Three-engine automated tests also verify focus after origin editing. Selected axe and ARIA checks passed; Narrator exists on the host but spoken output was not verified. No complete WCAG conformance is claimed. [QUICK_USABILITY_REVIEW.md](QUICK_USABILITY_REVIEW.md) records the long mobile page and absence of first-time trader testing.

The fictional Chromium commercial PDF was two A4 pages. Other print clients and physical printers were not exhaustively tested.

## Build, security and limitations

A fresh isolated local build matched the standalone output byte-for-byte; see [FINAL_BUILD_VERIFICATION.md](FINAL_BUILD_VERIFICATION.md). [SECURITY_AUDIT.md](SECURITY_AUDIT.md) records local tests and limits; no independent certification is claimed. Country-specific exemptions, statutory rounding other than documented cases, tax recovery and applicability require qualified review. Approved real commercial validation remains pending.

## Final publication hygiene

After conditional maintainer approval, the standalone was rebuilt with the same SHA-256 and all 195 Node regression tests passed again. Two historical failure logs retained their truthful outcomes with local paths replaced by relative paths. Historical publication commands were moved out of the current README; their existing branding check now verifies the historical document. The prior complete browser run remains applicable because the application source and standalone HTML did not change.
