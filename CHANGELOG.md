# Changelog

## 1.0.0-beta.1 candidate (2026-12-01)

- Corrected dynamic Marathi diagnostics and currency-dependent labels; retained keyboard focus after re-rendering selects and editing item origin.
- Replaced broad CLDR display-name guessing with Unicode CLDR 48.2 regular region identifiers; old aliases can be opened for correction but cannot be used as valid calculation inputs.
- Prepared the offline manual-estimate beta candidate and documented its country, accessibility, security and commercial-validation limitations. The maintainer approved public beta publication subject to final privacy checks on 2026-12-01.

## Unreleased development snapshot

- Fixed a browser startup exception when creating textareas.
- Reconciled rounded payment schedules using largest-remainder allocation.
- Added an in-session light/dark theme.
- Added Chromium evidence, payment boundary tests, and release-readiness records.
- Confirmed the MIT copyright holder.

## 0.2.0

Independent offline India/UAE costing estimator; see the bundled baseline documentation.
## Development continuation (unreleased)

- Added local quotation persistence, validated JSON import/export, protected CSV export, search and scenario comparison.
- Added worldwide manual customs amounts and CLDR-based currency minor units.
- Added shipment-date milestones and explicit dated financing cash flows.
- Expanded local automated and multi-browser checks; release gates remain open.
- Added an unsaved-change confirmation and page-exit warning.
## Phase 3 development work (not released)

- Added limited, user-entered customs models for USA, UK, Germany, Saudi Arabia, Singapore, China and Australia, plus India/UAE support for additional origins.
- Corrected China VAT rounding to fen before commercial FX conversion; rates and legal eligibility remain user inputs.
- Marked India's SWS estimate incomplete when other duties are present unless an assessed SWS amount or an explicit not-applicable status is supplied; migrated quotation model version 2 to 3.
- Corrected DDP valuation editor initialization, prototype-name payment validation, malformed evidence URLs, local deletion/recovery, empty corrupt storage handling and local-server junction escape.
- Improved commercial print layout and CSV detail; added Marathi diagnostics and multi-browser, accessibility and adversarial tests.

## Phase 4 development work (not released)

- Validate item origin against the country registry and scope India-UAE CEPA checks to that corridor; use a general preference-review label for other routes.
- Clear affected customs, financing and evidence assumptions when changing routes, currencies, origin, model or Incoterm; require review of UAE VAT bases that omit a positive customs duty.
- Added a strict item-list CSV import and fictional downloadable template; JSON remains the complete quotation exchange format and cost-sheet CSV remains a report.
- Updated worldwide branding, Marathi diagnostics, source links and ARIA labels; show only relevant customs fields in the evidence audit. Expanded adversarial, country-switch and multi-browser checks. Pinned CI actions to commit identifiers resolved from their official repositories.
