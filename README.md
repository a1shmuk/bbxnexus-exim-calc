# BBXNexus EXIM Calc v1.0.0-beta.1 — beta candidate

**Beta candidate approved by the maintainer for public release; final local privacy checks completed.** This is not a stable v1.0.0 release. BBXNexus EXIM Calc is a local, offline-capable trade-cost estimator. It has no runtime package dependencies, backend, login, telemetry or automatic rate feed. Bundled examples and screenshots are fictional. Calculations are estimates, not commercial, legal or banking advice. See [release acceptance](docs/RELEASE_ACCEPTANCE.md).

## Start

Open `BBXNexus_EXIM_Calc_Offline.html` in a modern browser. For development, install Node.js 20 or newer and run:

```sh
npm run build
npm test
npm start
```

Visit http://127.0.0.1:8080 for the modular version. No npm install is required for the application or Node tests. Rebuild the standalone file after source changes.

## Build an estimate

Choose Quick or Advanced mode; Quick keeps additional shipment costs in an expandable section. Open Local quotations and backups to manage saved scenarios. Then enter the shipment, named Incoterm point, product, quantities, supplier rate, costs, payment assumptions, customs values and profit target. Blank values remain unknown; explicitly mark absent charges Not applicable. Check the result's missing inputs and compliance warnings. Invoiced and saleable quantities must not exceed the purchased quantity. Estimate and print results are invalidated when inputs change. Use Print / save PDF for the browser print dialog.

India and UAE retain separate limited customs calculations for supported routes with distinct dispatch and destination countries. Additional limited user-entered models are available for Singapore, USA, UK, Germany, Saudi Arabia, China and Australia; their documented bases and exceptions require independent review. India's BCD-only SWS estimate is incomplete when other duties apply unless an assessed SWS amount or explicit not-applicable status is supplied. Select **Worldwide manual amounts** for other routes: choose the dispatch and destination regions and supply actual assumed duty and import-tax amounts and their currency. This mode does not infer a customs valuation, tariff, tax rate, FTA eligibility or legal compliance. Changing a country clears route-specific charges and manual customs assumptions. [Country support and official research](docs/COUNTRY_SUPPORT.md).

All 11 Incoterms 2020 and 12 payment formats remain indicative estimates. FAS/FOB/CFR/CIF require sea mode; CIF/CIP require seller insurance cost. For DDP the entered customs amounts are included once in the seller's costs. India/UAE quote-linked DDP valuation remains unsupported; supply independent values. Incoterms do not decide ownership, payment or every contract obligation.

Changing an item's origin, an Incoterm, customs mode, route or an amount's currency clears affected assumptions and evidence. Changing the reporting currency also clears the buyer cap and financed principal or cash-flow amounts; inspect and re-enter them before calculating. UAE VAT with a positive duty requires the duty-inclusive tax base; applicable excise and other adjustments remain the user's responsibility.

For dated schedules, supply an optional shipment date. Installment day offsets then produce due dates. Dated financing is simple interest on explicit drawdowns and repayments through a user-entered end date, with ACT/365 or ACT/360 selected explicitly. It is independent of the payment schedule and is not a credit or LC compliance assessment. Enter bank fees once and avoid duplicating interest.

## Local quotations and privacy

Save drafts, reopen or edit them, rename, duplicate, delete with confirmation, search and compare scenarios. Opening another scenario or starting a new one prompts before discarding unsaved edits; the browser also warns on page exit. Export a current quotation or the full collection as JSON; import validates a versioned schema, a 1 MB maximum, bounded lists, field lengths, numeric formats and enumerations. Model version 2 is migrated to version 3 when read; unsupported future versions are rejected. CSV cost-sheet export includes entered item quantities, rates, charges and available current totals with partial-status labels. Cells that could be interpreted as spreadsheet formulas are protected. Import item CSV creates a new partial draft using the strict item-list schema documented in [CSV_IMPORT.md](docs/CSV_IMPORT.md). A cost-sheet CSV is a report and cannot be imported as a complete quotation; use JSON for a full quotation exchange. Use the backup control before clearing browser data. **Browser storage is local and unencrypted, can be lost, and is accessible to other code with access to the same browser origin.** The delete-all control removes this application's saved quotation collection from the current origin and clears the open form; downloaded backups and other origins remain. File URLs and localhost may use separate storage. Do not put real quotations, backups or customer data in this project folder or GitHub.

## Precision and limitations

Amounts use exact BigInt rationals. Display and payment allocations use the browser's CLDR currency minor-unit conventions, and the supplier ceiling rounds downward in the supplier currency's minor unit. Commercial FX is user supplied. Generic manual customs amounts use commercial FX to convert those amounts; the India/UAE models also support separate customs valuation FX. Missing and zero are distinct. Scenario comparisons show the currency of each result; they do not convert or rank different currencies.

The two-letter country/region selector uses the current regular region identifiers from Unicode CLDR 48.2, including certain territories and exceptional region identifiers; it is not a determination of customs territory or trade eligibility. Previously saved drafts using older codes can be opened for correction, but an invalid route or origin is flagged when calculated. The bundled region data is covered by [LICENSE-UNICODE.txt](LICENSE-UNICODE.txt); project source remains under the MIT license.

English and Marathi interface labels and sampled dynamic diagnostics were reviewed across the supported modes; user-entered text remains as entered, native browser controls follow browser settings, and unexpected technical messages may remain in their original language. The long Quick-mode layout and commercial print output need real-user usability validation. Dated finance requires independent confirmation of principal and timing. Special duties, recoverable taxes, full country-specific exemptions, special duties and compliance determinations, real commercial validation, full accessibility review and broader security review remain incomplete. See [formulas](docs/FORMULAS.md), [security](docs/SECURITY_AUDIT.md), and [tests](docs/TEST_REPORT.md).

![Fictional mobile example](docs/evidence/mobile-390.png)

## Copyright and contribution

MIT license, Copyright (c) 2026 Abhishek Deshmukh. See [LICENSE](LICENSE), [CONTRIBUTING](CONTRIBUTING.md) and [SECURITY](SECURITY.md). Do not contribute private code, real customer quotations, credentials or proprietary material.

Historical release commands are retained separately in [HISTORICAL_RELEASE.md](docs/HISTORICAL_RELEASE.md); they are not current publication instructions.
