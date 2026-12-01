# Contributing to BBXNexus EXIM Calc

Contributions of tests, accessibility fixes, translations, formulas and corridor research are welcome. Before a contribution, confirm you have rights to share it under the project's license. Do not submit client quotes, customer data, private source code, secrets, paid tariff databases, unlicensed content or identifying documents.

1. Fork the repository after it is published; create a feature branch.
2. Keep calculations independent from the DOM and use decimal strings / exact rational arithmetic. Add deterministic tests for every formula change; `npm run build
 npm test` must pass.
3. For a new corridor, implement distinct country rules. Cite official sources, effective date, tariff jurisdiction, assumptions and limitations. Never invent a tariff, silently infer an HS code, copy the opposite corridor, or claim independent verification without evidence.
4. Keep the application usable on mobile and with a keyboard, provide English and Marathi labels, and do not add paid APIs or external runtime dependencies without an explicit maintainer decision.
5. Open a pull request with the problem, changes, tests and limitations. Use synthetic fixtures. Document breaking changes and preserve existing fixtures.

Report security problems privately to the repository maintainer once a contact route is established; avoid posting private information in an issue.
