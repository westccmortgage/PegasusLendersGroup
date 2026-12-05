# Pegasus Lenders Group LLC

Source for [pegasuslendersgroup.com](https://pegasuslendersgroup.com).

The corporate website represents the group and its business lines. It is separate from product interfaces, capital intake and internal administration.

## Corporate front — v1

- **Design system:** `corporate.css` — white/off-white, restrained navy and graphite, Inter typography, generous spacing, fine rules. No decorative animation, property imagery or marketing card layouts. Each corporate page uses one subdued watermark of the original modern Pegasus emblem. The homepage has a single near-white illustrative architectural background; it does not depict a specific group asset.
- **Corporate content:** `tools/corporate-content.mjs` — the approved public identity, business lines, navigation, editorial articles and verified media destinations. Update the public business registry here; do not duplicate it across pages.
- **Generator:** `tools/generate-corporate.mjs` — generates all corporate pages plus sitemap and machine-readable public information. The HTML is committed for static hosting; no runtime framework or client-side router is required.
- **Brand:** `assets/pegasus-corporate-mark-v1.png` is the existing Pegasus brand mark, optimized for the corporate header.

## Corporate pages

| Route | Purpose |
|---|---|
| `/` | Corporate identity and business lines |
| `/about` | The Group — purpose and approach |
| `/businesses` | Business lines and official destinations |
| `/direct-lending` | Overview of the developing private credit initiative |
| `/leadership` | Real leadership and founding experience |
| `/insights` | Verified media and publications |
| `/insights/building-for-the-long-term` | First corporate editorial perspective |
| `/partnerships` | Professional collaboration |
| `/contact` | Corporate inquiries |

The current business-purpose capital-relationship desk remains available at `/capital-providers`, `/financing-scenarios`, `/credit-criteria` and `/how-it-works`. The existing development experience page, conference landing page, legal pages, thank-you and 404 routes are preserved. Do not change their forms, routes, tracking fields, or legal text as part of corporate-only work.

## Business boundaries

Pegasus Capital Network is the business discovery platform. Pegasus Direct Lending is a developing private real estate credit initiative. Pegasus Private Network is an educational real-asset initiative.

Do not make unverified claims of legal ownership, regulatory authority, current investment offerings, direct lending capacity, financing commitments or investment returns. Each business must be represented according to its actual operator, status and disclosures.

## Development

Generate or update only the corporate layer:

```sh
node tools/generate-corporate.mjs
node tools/check-corporate.mjs
```

To regenerate the complete existing site, including its legacy workflow pages:

```sh
node tools/generate-site.mjs
node tools/check-corporate.mjs
```

The editorial article registry is in `tools/corporate-content.mjs`. Add reviewed, factual articles there; the generator creates their pages, listing and sitemap entries. Keep the homepage layout unchanged.

The full generator runs the corporate generation last. The static site remains deployed from the repository root; no change to the existing Netlify build configuration is required.

The two existing Netlify Forms are `capital-provider-criteria` and `financing-scenario`. Preserve the consent language, UTM fields, form names and `/thank-you` handling. Corporate pages do not introduce new forms, payments, user accounts or administration.

Keep corporate front changes separate from the central-admin work; review the deployment preview before production release.

## Technical verification

After changing either generator, regenerate the complete site and validate metadata:

```sh
node tools/generate-site.mjs
node tools/check-corporate.mjs
node tools/check-technical.mjs
```

Run the installed Netlify CLI locally, without linking or deploying:

```sh
netlify dev --offline --no-open --skip-gitignore --framework '#static' --dir . --port 8875
node tools/check-technical.mjs http://localhost:8875
```

The HTTP check only accepts localhost. It checks canonical and trailing-slash URLs,
`.html` redirects, query preservation, existing redirects, missing-page 404s and the
social image. It never submits a form. Production remains `pegasuslendersgroup.com`;
these local results do not verify Cloudflare, real Netlify Forms delivery or Google indexing.

The corporate generator owns the final `_redirects`. Explicit rewrites serve known
HTML routes after Netlify slash normalization; do not introduce slash-removal 301s,
which can loop. HTTPS enforcement belongs at the CDN and requires a separate approved
production configuration change. Keep the existing phone in the content registry so
regeneration preserves the published contact details.
