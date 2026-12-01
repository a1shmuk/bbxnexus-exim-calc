# Local security and privacy review — Phase 3

Reviewed 2026-12-01. This is a local engineering review, not an independent security certification or a guarantee of safety.

## Tests and fixes

- JSON import enforces a versioned allowlist, 1 MB byte limit, bounded arrays, numeric syntax and enum checks. Tests reject nested prototype keys, duplicate IDs, malformed or oversized input and invalid numbers. Malformed JSON is reported without echoing the payload.
- The calculation API now rejects inherited prototype names such as `constructor` as payment methods. A regression test reproduces the earlier defect.
- The local development server now checks canonical file paths before reading, preventing the tested junction and traversal escapes. A regression test creates a fictional outside-root sentinel. This server is a local development aid, not a hardened security boundary; a concurrent filesystem race has not been independently assessed.
- Verified-source attestation now requires a syntactically valid HTTPS URL without embedded credentials. A source label remains the user's attestation, not independent source verification. The fixed source links use `noopener noreferrer`; user evidence strings are displayed as text, not active links.
- Browser tests inject an HTML event-handler payload in a quotation name and product description and confirm it remains text. CSV cells are quoted and formula-like prefixes, including leading control or whitespace characters, are prefixed with an apostrophe. Spreadsheet behavior varies; this is not proof against every application-specific interpretation.
- Tests cover corrupted and empty stored data, simulated quota failure and explicit deletion. Delete-all removes the application's localStorage key and clears the open form; deleting the open saved quotation also clears the form after confirmation. Downloaded backups and other browser origins are not deleted. Browser storage is unencrypted and can be lost.
- Browser request monitoring is limited to the documented test flows. No analytics, automatic rate feed, server-side storage or runtime package dependencies were introduced. External Playwright and axe tools are used only for testing.

## Remaining limitations

No independent penetration test, full threat-model review, restrictive content-security policy or third-party certification has been completed. User-supplied sources, valuation and legal applicability are not authenticated. The complete staged inventory, screenshots and fictional fixtures must be reviewed for privacy before publication; never stage real quotations, backups, `.env` files, credentials or private business material. Common credential-pattern scans cannot prove an absence of secrets.

The Phase 3 local inventory scan found no `.env` file or matches for common private-key, GitHub token and AWS access-key patterns. This limited pattern scan is not a comprehensive secret scan or maintainer approval. The final local Chromium XSS and selected accessibility checks are recorded in `phase3-final-targeted-results.txt`.

## Phase 4 local additions

Item CSV import uses an exact allowlisted header, bounded UTF-8 input, strict quoting, bounded rows and cells, validated registry codes and the existing quotation model validator. It rejects formula-like item descriptions, malformed input, control characters and report-shaped CSV; parsing and validation occur before the open draft is replaced. A fictional HTML payload imported through CSV was verified to remain inert text in Chromium. JSON remains the lossless backup format. See [CSV_IMPORT.md](CSV_IMPORT.md).

The two CI actions are pinned to immutable commit IDs resolved from their official repositories on 2026-12-01. The application has no runtime npm packages; externally installed browser-testing tools and browser binaries are development dependencies and were not independently supply-chain certified. CI and deployment have not been executed on GitHub.

Final local browser regressions also cover relevant-only customs evidence, the translated ARIA and source-link labels, CSV HTML payloads as inert text, country models, keyboard focus, selected automated accessibility rules and fictional print output. The evidence files and logs contain fictional data. The staged inventory and a pattern scan are engineering aids, not a substitute for the final privacy review of every staged item before publication.

## Final beta candidate review — 2026-12-01

The local source review rechecked JSON and CSV import validation, prototype keys, numeric limits, storage errors and deletion, safe text rendering, formula escaping, HTTPS evidence URLs, fixed source links, offline request monitoring, local server paths and runtime dependency inventory. Browser regressions include malicious text and import cases, and the full final suite reports its monitored offline request checks. The application has no runtime npm packages; CI actions are pinned to commit IDs. Test-only Playwright tooling is outside the publication inventory and is not independently certified.

A fresh local scan of workspace files found no matches for common private-key, GitHub token, AWS access key, Slack token, Google API key or OpenAI API key patterns and no `.env` file. Pattern scans and fictional-example review cannot prove the absence of private information; the authorized final privacy review must include [STAGED_INVENTORY.md](STAGED_INVENTORY.md), source, logs, screenshots and PDFs before publication. No independent penetration test or third-party security certification has been performed.

## Publication hygiene after maintainer approval

On 2026-12-01 the maintainer authorized public beta publication subject to final privacy checks. Absolute local paths in the two historical failure logs were replaced with relative paths, retaining the failure evidence. The staged inventory, fictional JSON fixtures and generated screenshot/PDF provenance were reviewed; common private-key and token patterns, environment files and local absolute-path patterns were scanned. The only email-shaped test fixture is a fictional `example.com` address. These local checks do not establish third-party security certification or guarantee the absence of confidential data.
