import { readFileSync, existsSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { resolve, join } from "node:path";
import assert from "node:assert/strict";
import {
  group,
  businessLines,
  ecosystemMetrics,
  navigation,
  mediaItems,
  legacyPaths,
  conferenceHubs,
  editorialArticles,
  organizationSchema,
  founderSchema
} from "./corporate-content.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = path => readFileSync(resolve(root, path), "utf8");
const exists = path => existsSync(resolve(root, path));

const allHtmlFiles = [
  "index.html",
  "about.html",
  "businesses.html",
  "direct-lending.html",
  "leadership.html",
  "press-and-media.html",
  "insights.html",
  "partnerships.html",
  "contact.html",
  "capital-providers.html",
  "financing-scenarios.html",
  "credit-criteria.html",
  "how-it-works.html",
  "development-experience.html",
  "aapl.html",
  "privacy.html",
  "terms.html",
  "disclosures.html",
  "thank-you.html",
  "404.html",
  ...editorialArticles.map(a => "insights/" + a.slug + ".html"),
  ...conferenceHubs.map(e => "events/" + e.slug + ".html")
];

const sitemapRoutes = [
  "/",
  ...navigation.map(n => n.path),
  "/leadership",
  "/direct-lending",
  ...legacyPaths,
  ...conferenceHubs.map(e => e.path),
  ...editorialArticles.map(a => "/insights/" + a.slug)
];

assert(exists(group.mark.slice(1)), "Corporate brand mark missing");
assert(exists("corporate.css"), "Corporate CSS missing");
assert(exists("assets/pegasus-corporate-watermark-v1.png"), "Original modern Pegasus watermark missing");
const css = read("corporate.css");
assert(css.includes("--ink:#111e2d") && css.includes("--white:#fff"), "Design tokens changed");
assert(css.includes(".mobile-nav[open] .mobile-links"), "Responsive navigation missing");
assert(css.includes("@media(min-width:1600px)") && css.includes("aspect-ratio:3/1"), "Wide-screen architecture proportions missing");
assert(css.includes("body::before") && css.includes("pegasus-corporate-watermark-v1.png"), "Original Pegasus mark missing");
assert(exists("assets/corporate-architecture-v1.webp") && css.includes(".market-tape") && css.includes(".front-grid") && css.includes(".editorial-plate"), "Homepage editorial broadsheet system missing");
assert(read("index.html").includes("/assets/corporate-architecture-v1.webp"), "Homepage architectural plate image missing");

const titles = new Set();
for (const file of allHtmlFiles) {
  assert(exists(file), "Missing HTML file: " + file);
  const html = read(file);
  assert.equal((html.match(/<h1\b/g) || []).length, 1, file + ": must have exactly one H1");
  const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
  assert(title && !titles.has(title), file + ": missing or duplicate title");
  titles.add(title);
  assert(html.includes(`href="/corporate.css?v=${group.cssVersion}"`), file + ": must use unified corporate.css");
  assert(!html.includes("/styles.css"), file + ": legacy styles.css still referenced");
  assert(html.includes('<details class="mobile-nav">'), file + ": missing native mobile navigation");
  assert(html.includes('id="main"'), file + ": missing accessible main");
  assert(!html.includes("ChatGPT by OpenAI"), file + ": stray ChatGPT footer link must be removed");
  assert(!/<footer[\s\S]*href="\/aapl"[\s\S]*<\/footer>/i.test(html), file + ": stale /aapl footer link must be removed");
  assert(html.includes('name="twitter:card" content="summary_large_image"'), file + ": twitter:card must be summary_large_image");
  assert(html.includes(`href="tel:${group.phone}"`), file + ": missing corporate telephone");
  assert(!/[↗→]/.test(html), file + ": use SVG icons rather than unicode arrows");

  for (const nav of navigation) {
    assert(html.includes('href="' + nav.path + '"'), file + ": missing header nav " + nav.path);
  }
  assert(html.includes('href="/leadership"'), file + ": /leadership must remain reachable via footer");
  const primaryNav = html.match(/<nav class="primary"[^>]*>([\s\S]*?)<\/nav>/)?.[1] || "";
  assert(!primaryNav.includes('href="/leadership"'), file + ": Leadership must not appear in primary top navbar");
  assert(html.includes('class="network-link" href="https://pegasuscapitalnetwork.com/"'), file + ": missing Capital Network header link");

  // Verify JSON-LD parses cleanly and matches upgraded Organization schema
  const jsonLdBlocks = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)];
  assert(jsonLdBlocks.length >= 1, file + ": missing JSON-LD");
  const schemas = jsonLdBlocks.flatMap(m => JSON.parse(m[1]));
  assert.deepEqual(schemas.find(s => s["@type"] === "Organization"), organizationSchema, file + ": Organization schema mismatch");

  // Verify all internal links and asset references resolve cleanly
  for (const match of html.matchAll(/\b(?:href|src)="(\/[^"]*)"/g)) {
    const href = match[1].split(/[?#]/)[0];
    if (href === "/") continue;
    const path = href.slice(1);
    assert(exists(path) || exists(path + ".html"), file + ": unresolved internal route or asset " + href);
  }

  // Basic HTML structure balance sanity check
  assert(html.startsWith("<!DOCTYPE html>"), file + ": missing doctype");
  assert(html.includes("</html>"), file + ": missing closing html tag");
  assert.equal((html.match(/<form\b/g) || []).length, (html.match(/<\/form>/g) || []).length, file + ": unbalanced form tags");
}

// Ecosystem scale strip on index.html and businesses.html
for (const file of ["index.html", "businesses.html"]) {
  const html = read(file);
  for (const business of businessLines) {
    assert(html.includes(business.name), `${file}: missing business ${business.name}`);
    assert(html.includes(business.destination), `${file}: missing business destination ${business.destination}`);
  }
  for (const metric of ecosystemMetrics) {
    assert(html.includes(metric.value) && html.includes(metric.label), `${file}: missing ecosystem metric ${metric.value} ${metric.label}`);
  }
  for (const pcnPath of ["/lenders", "/infrastructure", "/inspections", "/media-kit"]) {
    assert(html.includes("https://pegasuscapitalnetwork.com" + pcnPath), `${file}: missing PCN link ${pcnPath}`);
  }
}

// Leadership Person schema & links
const leadership = read("leadership.html");
const leadershipSchemas = JSON.parse(leadership.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
assert.deepEqual(leadershipSchemas.find(s => s["@type"] === "Person"), founderSchema, "leadership.html: Person schema mismatch");
assert(leadership.includes('href="/development-experience"'), "leadership.html: missing link to /development-experience");
assert(leadership.includes('href="/press-and-media"'), "leadership.html: missing link to /press-and-media");

// Press & Media page checks
const press = read("press-and-media.html");
assert(press.includes("50-word biography") && press.includes("150-word biography"), "press-and-media.html: missing 50/150-word bios");
assert(press.includes("Private Real Estate Credit") && press.includes("Construction Execution") && press.includes("AI &amp; Data-Center Infrastructure Financing"), "press-and-media.html: missing speaking topics");
assert(press.includes("https://www.youtube.com/@PegasusCapitalNetwork"), "press-and-media.html: missing YouTube channel link");
assert(press.includes("partnerships@pegasuslendersgroup.com"), "press-and-media.html: missing partnerships email");
assert(press.includes("https://pegasuscapitalnetwork.com/media-kit"), "press-and-media.html: missing PCN media kit link");

// Metro Connect 2027 & BPCON2027 conference hub checks
const metro = read("events/metro-connect-2027.html");
assert(metro.includes('name="conference-meeting"') && metro.includes('data-netlify="true"') && metro.includes('action="/thank-you"'), "events/metro-connect-2027.html: missing Netlify meeting form attributes");
assert(metro.includes("February 7–10, 2027") && metro.includes("February 6–9, 2027"), "events/metro-connect-2027.html: missing dates");
assert(metro.includes("https://pegasuscapitalnetwork.com/infrastructure"), "events/metro-connect-2027.html: missing Infrastructure Deal Monitor link");
assert(metro.includes("https://pegasuscapitalnetwork.com/media-kit"), "events/metro-connect-2027.html: missing PCN Media Kit link");

const bpcon = read("events/bpcon-2027.html");
assert(bpcon.includes('name="conference-meeting"') && bpcon.includes('data-netlify="true"') && bpcon.includes('action="/thank-you"'), "events/bpcon-2027.html: missing Netlify meeting form attributes");
assert(bpcon.includes("October 17–19, 2027") && bpcon.includes("Denver, CO"), "events/bpcon-2027.html: missing dates or location");
assert(bpcon.includes("https://www.biggerpockets.com/conferences/bpcon-2027"), "events/bpcon-2027.html: missing official BPCON2027 link");
assert(bpcon.includes("https://pegasuscapitalnetwork.com/media-kit"), "events/bpcon-2027.html: missing PCN Media Kit link");

// Contact routing form checks
const contact = read("contact.html");
assert(contact.includes('name="corporate-inquiry"') && contact.includes('data-netlify="true"') && contact.includes('action="/thank-you"'), "contact.html: missing Netlify corporate-inquiry form");
for (const opt of ["Institutional Capital Mandate ($2M+)", "Lender / Fund Buy-Box", "Conference / Media Partnership", "Strategic Partnership", "Press"]) {
  assert(contact.includes(opt), "contact.html: missing inquiry option " + opt);
}

// Capital providers form & PCN opt-in checks
const cap = read("capital-providers.html");
assert(cap.includes('name="capital-provider-criteria"') && cap.includes('data-netlify="true"') && cap.includes('netlify-honeypot="bot-field"') && cap.includes('js-track-form'), "capital-providers.html: missing required Netlify form attributes");
assert(cap.includes('name="pcnDirectoryOptIn"') && cap.includes("Also create or verify our company profile in the Pegasus Capital Network Directory"), "capital-providers.html: missing PCN directory opt-in checkbox");
for (const fname of ["form-name", "inquiryType", "utmSource", "utmMedium", "utmCampaign", "landingPage", "referrer", "bot-field", "name", "email", "phone", "company", "role", "markets", "capitalRange", "propertyTypes", "capitalFocus", "message", "consent"]) {
  assert(cap.includes(`name="${fname}"`), "capital-providers.html: missing form field " + fname);
}

// Financing scenarios keep two tracks. Direct Lending also serves private investors.
const fin = read("financing-scenarios.html");
assert(fin.includes('name="financing-scenario"') && fin.includes('data-netlify="true"') && fin.includes('netlify-honeypot="bot-field"') && fin.includes('js-track-form'), "financing-scenarios.html: missing required Netlify form attributes");
for (const fname of ["form-name", "inquiryType", "utmSource", "utmMedium", "utmCampaign", "landingPage", "referrer", "bot-field", "name", "email", "phone", "company", "state", "propertyType", "requestedAmount", "purpose", "closingDate", "lienPosition", "message", "consent"]) {
  assert(fin.includes(`name="${fname}"`), "financing-scenarios.html: missing form field " + fname);
}
const dl = read("direct-lending.html");
assert(dl.includes('href="#private-investors"'), "Direct Lending needs a mobile shortcut to the investor track");
assert.equal((dl.match(/<article class="track-card/g) || []).length, 3);
const investor = dl.match(/<article [^>]*id="private-investors">([\s\S]*?)<\/article>/)?.[1];
assert(investor?.includes("<h3>Private Investors</h3>"), "Direct Lending needs the private investor track");
assert(investor.includes('href="https://pegasusdirectlending.com/investors"') && investor.includes("Explore Private Lending"), "Investor link or label missing");
assert.equal((fin.match(/<article class="track-card/g) || []).length, 2);
assert(dl.includes("$2M+") && dl.includes("https://pegasuscapitalnetwork.com/calculators") && dl.includes("disclosures"), "direct-lending.html: missing dual-track triage or compliance link");
assert(fin.includes("$2M+") && fin.includes("https://pegasuscapitalnetwork.com/calculators") && fin.includes("disclosures"), "financing-scenarios.html: missing dual-track triage or compliance link");

// Insights media & editorial checks
const insights = read("insights.html");
for (const item of mediaItems) assert(insights.includes(item.destination.replace(/&/g, "&amp;")), "insights.html: media destination missing " + item.destination);
for (const a of editorialArticles) {
  assert(insights.includes('href="/insights/' + a.slug + '"'), "insights.html: editorial link missing");
  assert(read("insights/" + a.slug + ".html").includes(a.title), "Editorial page missing");
}

// _redirects internal-file 404 blocks & new routes
const redirects = read("_redirects");
for (const rule of [
  "/CLAUDE.md /404.html 404!",
  "/README.md /404.html 404!",
  "/tools /404.html 404!",
  "/tools/* /404.html 404!",
  "/press-and-media /press-and-media.html 200",
  "/events/metro-connect-2027 /events/metro-connect-2027.html 200",
  "/events/bpcon-2027 /events/bpcon-2027.html 200"
]) {
  assert(redirects.includes(rule), "_redirects: missing rule " + rule);
}

// Sitemap & llms.txt checks
const sitemap = read("sitemap.xml");
for (const route of sitemapRoutes) assert(sitemap.includes("<loc>" + group.domain + route + "</loc>"), "sitemap.xml: route missing " + route);
assert.equal((sitemap.match(/<loc>/g) || []).length, new Set(sitemapRoutes).size, "sitemap.xml: unexpected URL count");
const llms = read("llms.txt");
assert(llms.includes("/press-and-media") && llms.includes("/events/metro-connect-2027") && llms.includes("/events/bpcon-2027"), "llms.txt: missing new corporate routes");

// Zero console.log in all JS/MJS files across the repo
function checkNoConsoleLog(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) checkNoConsoleLog(full);
    else if (/\.(?:m?js)$/.test(entry.name)) {
      const src = readFileSync(full, "utf8");
      assert(!/\bconsole\.log\s*\(/.test(src), "console.log found in " + full);
    }
  }
}
checkNoConsoleLog(root);

process.stdout.write(`PASS: ${allHtmlFiles.length} unified HTML pages, schemas, Ecosystem Scale strip, forms, _redirects 404 blocks, sitemap (${new Set(sitemapRoutes).size} URLs), llms.txt, and zero console.log.\n`);
