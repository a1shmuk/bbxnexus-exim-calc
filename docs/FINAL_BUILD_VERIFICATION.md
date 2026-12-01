# Independent offline build verification

On 2026-12-01, the current `index.html`, `styles.css`, `build-standalone.mjs` and `src` directory were copied to a fresh verification directory outside the repository. Running the builder there produced a standalone file byte-for-byte identical to the workspace output.

SHA-256 of each standalone HTML: `78a224f8fd3ebf0d282e6ca16b238f0f23aa70b66c796dc2c5e7b370974f3e31`.

This confirms reproducibility of these local source inputs; it is not independent third-party verification or a substitute for maintainer review of publication contents.
