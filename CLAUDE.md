# Pegasus Lenders Group — durable project instructions

## Canonical project

- Corporate website: https://pegasuslendersgroup.com
- Repository: https://github.com/westccmortgage/PegasusLendersGroup
- Corporate front and central administration are distinct workstreams.
- Keep production work in this repository and review changes on a separate feature branch before release.

## Corporate foundation

Pegasus Lenders Group LLC is the corporate center of a developing business ecosystem. The corporate front represents the group, its verified business lines, leadership, insights and partnerships. Product functions remain on their own sites.

- Pegasus Capital Network: voluntary business profiles, discovery and member-directed relationships.
- Pegasus Direct Lending: developing private real estate credit initiative; current business-purpose capital relationships continue through the existing desk.
- Pegasus Private Network: real-asset education and development of future infrastructure.

Do not infer legal ownership or licensing from shared branding. Keep the actual operator, status, and regulated activity boundaries clear. Do not present projects as current capital raises without explicit owner approval and appropriate offering structure.

## Design system

The corporate design is deliberately restrained and consistent with the Pegasus identity: white/off-white, graphite, navy, Inter, generous whitespace, simple text and fine horizontal rules.

- Use `corporate.css` and the existing Pegasus corporate mark, not a different design on each page.
- Maintain the stable corporate navigation: The Group, Businesses, Leadership, Insights, Partnerships, Contact.
- No property photos, property addresses, stock imagery, decorative animation, colorful marketing cards, hero banners, fake statistics or unnecessary visual elements on the corporate front.
- The approved original modern Pegasus emblem is the sole decorative brand watermark. The homepage may also use its approved, near-white illustrative architecture background. Do not present it as an actual property or portfolio; no other decorative imagery.
- No new product application interfaces on the corporate front. The homepage represents the group, not a loan or investment sales funnel.

Update `tools/corporate-content.mjs` and `tools/generate-corporate.mjs`; regenerate the HTML using `node tools/generate-corporate.mjs` and run `node tools/check-corporate.mjs`. Do not independently hand-edit duplicate generated navigation or business lists.

## Existing workflows and compliance

Preserve the existing human-led capital relationship workflows and legal pages. Keep the two Netlify Forms, their consent and attribution fields, submission paths, privacy and legal disclosures intact.

The public site is not represented as a bank, depository institution, registered broker-dealer, investment adviser, crowdfunding portal, securities exchange, escrow, automated underwriting or mortgage loan originator. It does not accept money, loan commitments, investments, sensitive financial documents or payments through the website. Do not promise financing, matching, returns, closing or deal volume.

Do not introduce payments, subscriptions, investor accounts, automated qualification, accreditation or KYC/AML processes in the corporate front. Do not publish private owner information, project financing, balances, returns, internal financial data, or unconfirmed offerings.

Required legal pages remain Privacy, Terms and Disclosures. The corporate content registry stores only public information, not secrets or private strategy.

## Release and integration

- Corporate pages should not alter the existing capital-provider or financing-scenario forms, their processing, existing redirects, authentication, databases, environment variables, or internal administration.
- New corporate pages have canonical URLs, unique titles and descriptions, shared navigation, and verified destinations.
- Keep the sitemap and public descriptions synchronized by the generator.
- Expand editorial content through Insights and its article registry; do not clutter the approved homepage or change the visual foundation to accommodate new articles.
- Test desktop/mobile behavior, accessibility, links, and the existing workflow routes before release.
