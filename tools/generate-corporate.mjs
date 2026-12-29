import { writeFileSync, mkdirSync } from "node:fs";
import {
  group,
  privateInvestors,
  founderProfile,
  businessLines,
  ecosystemMetrics,
  ecosystemLinks,
  navigation,
  mediaItems,
  legacyPaths,
  principles,
  partnershipAreas,
  speakingTopics,
  conferenceHubs,
  editorialArticles,
  founderSchema,
  organizationSchema
} from "./corporate-content.mjs";

const root = new URL("../", import.meta.url);
const escape = value => String(value).replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);
const externalAttrs = ' target="_blank" rel="noopener noreferrer"';
const arrow = external => '<svg class="arrow" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="' +
  (external ? "M4 12L12 4M6 4h6v6" : "M3 8h10M9 4l4 4-4 4") + '"/></svg>';
const textLink = (destination, label, external = false) =>
  '<a class="text-link" href="' + escape(destination) + '"' + (external ? externalAttrs : "") +
  ">" + escape(label) + " " + arrow(external) + "</a>";

function navLinks(active) {
  return navigation.map(item => '<a href="' + item.path + '"' +
    (item.key === active ? ' aria-current="page"' : "") + ">" + escape(item.label) + "</a>").join("\n      ");
}

function marketTape() {
  const items = ecosystemMetrics.map(m => `<a class="tape-item" href="${escape(m.destination)}"${externalAttrs}><span class="tape-val">${escape(m.value)}</span><span class="tape-lbl">${escape(m.label)}</span></a>`).join("\n        ");
  return `<div class="market-tape" role="region" aria-label="Pegasus Capital Network operating footprint">
    <div class="wrap tape-inner">
      <div class="tape-metrics">
        ${items}
      </div>
      <a class="tape-event" href="${escape(leadEvent.path)}"><span>Metro Connect USA · Feb 2027</span> ${arrow(false)}</a>
    </div>
  </div>`;
}

function header(active) {
  return `<header>
    <div class="wrap header-inner">
      <a class="brand" href="/" aria-label="Pegasus Lenders Group home">
        <img src="${group.mark}" alt="" width="36" height="31">
        <span class="brand-text"><span class="brand-name">Pegasus</span><span class="brand-sub">Lenders Group LLC</span></span>
      </a>
      <div class="header-right">
        <nav class="primary" aria-label="Corporate navigation">${navLinks(active)}</nav>
        <div class="header-utility">
          <a class="network-link" href="https://pegasuscapitalnetwork.com/"${externalAttrs}>Capital Network ${arrow(true)}</a>
        </div>
      </div>
      <details class="mobile-nav">
        <summary>Menu</summary>
        <nav class="mobile-links" aria-label="Mobile corporate navigation">${navLinks(active)}<a class="mobile-links__sec" href="/leadership">Leadership</a><a href="https://pegasuscapitalnetwork.com/"${externalAttrs}>Capital Network ${arrow(true)}</a></nav>
      </details>
    </div>
  </header>`;
}

function footer() {
  return `<footer class="footer">
    <div class="wrap">
      <div class="footer-grid">
        <div>
          <div class="footer-brand__name">${escape(group.name)}</div>
          <p class="footer-brand__desc">${escape(group.overview)}</p>
          <div class="footer-brand__meta">
            <div><a href="tel:${group.phone}">${group.phoneLabel}</a></div>
            <div><a href="mailto:${escape(group.email)}">${escape(group.email)}</a></div>
            <div><a href="${escape(founderProfile.companyLinkedin)}"${externalAttrs}>LinkedIn</a> &nbsp;·&nbsp; <a href="${escape(founderProfile.youtube)}"${externalAttrs}>YouTube</a></div>
          </div>
        </div>
        <div class="footer-col">
          <h3>The Group</h3>
          <ul>
            <li><a href="/about">The Group</a></li>
            <li><a href="/leadership">Leadership</a></li>
            <li><a href="/development-experience">Development Experience</a></li>
            <li><a href="/partnerships">Partnerships</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h3>Businesses</h3>
          <ul>
            <li><a href="/businesses">Operating Architecture</a></li>
            <li><a href="https://pegasuscapitalnetwork.com/"${externalAttrs}>Pegasus Capital Network</a></li>
            <li><a href="/direct-lending">Pegasus Direct Lending</a></li>
            <li><a href="https://pegasusprivatenetwork.com/"${externalAttrs}>Pegasus Private Network</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h3>Operating Tools</h3>
          <ul>
            <li><a href="https://pegasuscapitalnetwork.com/lenders?utm_source=pegasuslendersgroup&amp;utm_medium=crosslink"${externalAttrs}>Lender Directory</a></li>
            <li><a href="https://pegasuscapitalnetwork.com/infrastructure?utm_source=pegasuslendersgroup&amp;utm_medium=crosslink"${externalAttrs}>Infrastructure Deal Monitor</a></li>
            <li><a href="https://pegasuscapitalnetwork.com/inspections?utm_source=pegasuslendersgroup&amp;utm_medium=crosslink"${externalAttrs}>Construction Inspections</a></li>
            <li><a href="https://pegasuscapitalnetwork.com/calculators?utm_source=pegasuslendersgroup&amp;utm_medium=crosslink"${externalAttrs}>Loan Calculators</a></li>
            <li><a href="https://pegasuscapitalnetwork.com/scenario-intake.html?utm_source=pegasuslendersgroup&amp;utm_medium=crosslink"${externalAttrs}>Match a Deal</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h3>Perspectives &amp; Media</h3>
          <ul>
            <li><a href="/insights">Insights</a></li>
            <li><a href="/press-and-media">Press &amp; Media</a></li>
            <li><a href="/events/metro-connect-2027">Metro Connect USA 2027</a></li>
            <li><a href="/events/bpcon-2027">BPCON2027 (Denver)</a></li>
            <li><a href="https://pegasuscapitalnetwork.com/media-kit?utm_source=pegasuslendersgroup&amp;utm_medium=crosslink"${externalAttrs}>Media &amp; Partner Kit</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-legal">
        <span class="footer-name">© ${new Date().getFullYear()} ${escape(group.name)} &nbsp;·&nbsp; Not a bank, broker-dealer, investment adviser, or mortgage loan originator.</span>
        <nav class="footer-nav" aria-label="Legal links">
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          <a href="/disclosures">Disclosures</a>
        </nav>
      </div>
    </div>
  </footer>`;
}

function layout(page) {
  const title = page.fullTitle || (page.key === "home" ? group.name : page.title + " | " + group.shortName);
  const canonical = page.path ? group.domain + page.path : "";
  const schemas = [organizationSchema];
  if (page.extraSchemas) schemas.push(...page.extraSchemas);
  if (page.article) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": canonical + "#article",
      headline: page.title,
      description: page.description,
      datePublished: page.article.date,
      mainEntityOfPage: canonical,
      author: { "@id": founderProfile.id },
      publisher: { "@id": group.domain + "/#organization" }
    }, {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: group.domain + "/" },
        { "@type": "ListItem", position: 2, name: "Insights", item: group.domain + "/insights" },
        { "@type": "ListItem", position: 3, name: page.title, item: canonical }
      ]
    });
  }
  const robots = page.robots || (["deploy-preview", "branch-deploy"].includes(process.env.CONTEXT) ? "noindex,nofollow" : "index,follow");
  const scriptTag = page.includeScript ? `\n  <script src="/script.js?v=${group.scriptVersion}"></script>` : "";
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(title)}</title>
  <meta name="description" content="${escape(page.description)}">
  <meta name="robots" content="${robots}">
${canonical ? `  <link rel="canonical" href="${canonical}">\n` : ""}  <link rel="sitemap" type="application/xml" href="${group.domain}/sitemap.xml">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${escape(group.shortName)}">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(page.description)}">
${canonical ? `  <meta property="og:url" content="${canonical}">\n` : ""}  <meta property="og:image" content="${group.domain}${group.socialImage}">
  <meta property="og:image:alt" content="Pegasus Lenders Group emblem">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image" content="${group.domain}${group.socialImage}">
  <meta name="twitter:image:alt" content="Pegasus Lenders Group emblem">
  <meta name="twitter:title" content="${escape(title)}">
  <meta name="twitter:description" content="${escape(page.description)}">
  <link rel="icon" href="${group.mark}" type="image/png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&amp;family=IBM+Plex+Serif:wght@400;500;600&amp;family=Inter:wght@400..800&amp;display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/corporate.css?v=${group.cssVersion}">
  <script type="application/ld+json">${JSON.stringify(schemas).replace(/</g, "\\u003c")}</script>
</head>
<body class="${page.key === "home" ? "corporate-home" : "corporate-inner"}">
  <a class="skip" href="#main">Skip to content</a>
  ${marketTape()}
  ${header(page.active || page.key)}
  <main id="main" tabindex="-1">
    <div class="page${page.key === "home" ? " home" : ""}">
      ${page.body}
    </div>
  </main>
  ${footer()}${scriptTag}
</body>
</html>
`;
}

function band(tone, inner, { id = "", compact = false, extraClass = "", ariaLabel = "" } = {}) {
  const idAttr = id ? ` id="${escape(id)}"` : "";
  const ariaAttr = ariaLabel ? ` aria-label="${escape(ariaLabel)}"` : "";
  const padClass = compact ? "band-pad band-pad--compact" : "band-pad";
  return `<section class="band band--${tone}${extraClass ? " " + extraClass : ""}"${idAttr}${ariaAttr}>
      <div class="wrap ${padClass}">${inner}</div>
    </section>`;
}

function heading(label, title, lead, extra = "", crumbLabel = "") {
  const crumb = crumbLabel ? `<div class="crumb"><a href="/">Home</a> &nbsp;/&nbsp; ${escape(crumbLabel)}</div>` : "";
  return `<section class="inner-head" aria-labelledby="page-title">
      <div class="wrap">
        ${crumb}
        <p class="eyebrow">${escape(label)}</p>
        <h1 id="page-title">${escape(title)}</h1>
        <p class="lead">${escape(lead)}</p>${extra ? "\n        " + extra : ""}
      </div>
    </section>`;
}

function contentBand(label, content, tone = "white", opts = {}) {
  return band(tone, `<div class="content-grid"><p class="side-label">${escape(label)}</p><div>${content}</div></div>`, opts);
}

const prose = inner => '<div class="prose">' + inner + "</div>";
const paragraph = content => "<p>" + escape(content) + "</p>";

const trackingFields = '<input type="hidden" name="utmSource"><input type="hidden" name="utmMedium"><input type="hidden" name="utmCampaign"><input type="hidden" name="landingPage"><input type="hidden" name="referrer">';
const honeypotField = '<div class="visually-hidden" aria-hidden="true"><label>Do not fill<input type="text" name="bot-field" tabindex="-1" autocomplete="off"></label></div>';

function field(label, name, type = "text", required = false, options = "", idPrefix = "") {
  const id = idPrefix ? `${idPrefix}-${name}` : name;
  const req = required ? ' <span class="req" aria-hidden="true">*</span>' : "";
  const attrs = required ? ' required aria-required="true"' : "";
  if (type === "select") {
    return `<div class="field"><label for="${escape(id)}">${escape(label)}${req}</label><select id="${escape(id)}" name="${escape(name)}"${attrs}><option value="">Select</option>${options}</select></div>`;
  }
  if (type === "textarea") {
    return `<div class="field field--full"><label for="${escape(id)}">${escape(label)}${req}</label><textarea id="${escape(id)}" name="${escape(name)}"${attrs}></textarea></div>`;
  }
  return `<div class="field"><label for="${escape(id)}">${escape(label)}${req}</label><input type="${escape(type)}" id="${escape(id)}" name="${escape(name)}"${attrs}></div>`;
}

function consentField() {
  return '<div class="field field--full checkbox-field"><label><input type="checkbox" name="consent" value="yes" required> <span>I request a business contact regarding the information submitted and acknowledge the <a href="/privacy">Privacy Policy</a> and <a href="/disclosures">Disclosures</a>.</span></label></div>';
}

function homeScaleLedger() {
  const items = ecosystemMetrics.map(m => `<a class="scale-item" href="${escape(m.destination)}"${externalAttrs}>
          <span class="scale-value">${escape(m.value)}</span>
          <span class="scale-label">${escape(m.label)}</span>
        </a>`).join("\n        ");
  const links = ecosystemLinks.map(l => textLink(l.destination, l.label, true)).join("\n          ");
  return `<aside class="scale-ledger" aria-label="Pegasus operating ecosystem scale">
      <div class="wrap">
        <div class="scale-grid">
        ${items}
        </div>
        <div class="scale-rail">
          <span class="scale-rail__note">Verified Operating Footprint · Pegasus Capital Network</span>
          <div class="scale-links">
          ${links}
          </div>
        </div>
      </div>
    </aside>`;
}

function financingTracks(isDirectLending = false) {
  const plgLink = isDirectLending
    ? textLink("/financing-scenarios", "Submit a structured scenario ($2M+)")
    : textLink("#scenario-form", "Continue to PLG direct scenario intake");
  const investorTrack = isDirectLending ? `
      <article class="track-card" id="private-investors">
        <p class="eyebrow">Track 3 · Pegasus Direct Lending</p>
        <h3>${escape(privateInvestors.title)}</h3>
        <p>${escape(privateInvestors.intro)}</p>
        <ul class="check-list">
          ${privateInvestors.topics.map(topic => `<li>${escape(topic)}</li>`).join("\n          ")}
        </ul>
        <div class="track-card__actions">
          <a class="corp-btn" href="${escape(privateInvestors.destination)}"${externalAttrs}>${escape(privateInvestors.action)} ${arrow(true)}</a>
        </div>
      </article>` : "";
  return `<div class="track-grid${isDirectLending ? " track-grid--direct" : ""}">
      <article class="track-card track-card--primary">
        <p class="eyebrow">Track 1 · PLG Direct Desk</p>
        <h3>Structured &amp; Institutional Scenarios ($2M+)</h3>
        <p>Human-led review for ground-up construction, complex bridge, recapitalization, and institutional real-asset capital relationships.</p>
        <ul class="check-list">
          <li>Individually reviewed by the Pegasus capital-relationship desk</li>
          <li>Confidential criteria-based alignment with private lenders, funds and family offices</li>
          <li>Direct relationship channel with no automated approvals or unlicensed referral fees</li>
        </ul>
        <div class="track-card__actions">
          ${plgLink}
          ${textLink("/credit-criteria", "Screening criteria")}
        </div>
      </article>
      <article class="track-card">
        <p class="eyebrow">Track 2 · Pegasus Capital Network</p>
        <h3>Instant Calculators, Live Deals &amp; Directory</h3>
        <p>Self-serve tools and open market discovery across 2,900+ indexed companies, 179+ lending programs, and active infrastructure deal flow.</p>
        <ul class="check-list">
          <li>DSCR, fix-and-flip, bridge and construction loan calculators</li>
          <li>Searchable U.S. lender directory, live deal matching and company profiles</li>
          <li>Live Infrastructure Deal Monitor and independent construction inspections</li>
        </ul>
        <div class="track-card__actions">
          ${textLink("https://pegasuscapitalnetwork.com/calculators?utm_source=pegasuslendersgroup&utm_medium=triage", "Loan calculators", true)}
          ${textLink("https://pegasuscapitalnetwork.com/scenario-intake.html?utm_source=pegasuslendersgroup&utm_medium=triage", "PCN live deal intake", true)}
          ${textLink("https://pegasuscapitalnetwork.com/lenders?utm_source=pegasuslendersgroup&utm_medium=triage", "Lender directory", true)}
        </div>
      </article>${investorTrack}
    </div>`;
}

function capitalProviderForm(context = "Website", includePcnOptIn = false) {
  const optIn = includePcnOptIn
    ? '<div class="field field--full checkbox-field checkbox-field--optin"><label><input type="checkbox" name="pcnDirectoryOptIn" value="yes"> <span>Also create or verify our company profile in the Pegasus Capital Network Directory</span></label></div>'
    : "";
  return `<form class="corp-form js-contact-form js-track-form" name="capital-provider-criteria" method="POST" action="/thank-you" data-netlify="true" netlify-honeypot="bot-field">
    <input type="hidden" name="form-name" value="capital-provider-criteria"><input type="hidden" name="inquiryType" value="Capital Provider Criteria — ${escape(context)}">${trackingFields}
    ${honeypotField}
    <div class="form-grid">
      ${field("Name", "name", "text", true)}
      ${field("Business Email", "email", "email", true)}
      ${field("Phone", "phone", "tel")}
      ${field("Company / Fund", "company", "text", true)}
      ${field("Role", "role", "select", true, "<option>Direct Lender</option><option>Fund Manager</option><option>Family Office</option><option>Investor</option><option>Loan Broker</option><option>Strategic Partner</option>")}
      ${field("States / Markets", "markets", "text", true)}
      ${field("Typical Loan / Check Range", "capitalRange", "text", true)}
      ${field("Property Types", "propertyTypes", "text", true)}
      ${field("Capital Focus", "capitalFocus", "select", true, "<option>Bridge</option><option>Construction</option><option>Acquisition</option><option>Rehabilitation</option><option>Commercial</option><option>Multifamily</option><option>Preferred Capital</option><option>Multiple</option>")}
      ${field("Current Buy Box / What You Want to Fund", "message", "textarea", true)}
      ${optIn}
      ${consentField()}
    </div>
    <div class="form-actions">
      <button type="submit" class="corp-btn">Publish Your Criteria ${arrow(false)}</button>
      <span class="form-note">Reviewed directly. No commitment or unlicensed fee obligation is created.</span>
    </div>
  </form>`;
}

function financingScenarioForm() {
  return `<form class="corp-form js-contact-form js-track-form" name="financing-scenario" method="POST" action="/thank-you" data-netlify="true" netlify-honeypot="bot-field">
    <input type="hidden" name="form-name" value="financing-scenario"><input type="hidden" name="inquiryType" value="Financing Scenario">${trackingFields}
    ${honeypotField}
    <div class="form-grid">
      ${field("Name", "name", "text", true)}
      ${field("Business Email", "email", "email", true)}
      ${field("Phone", "phone", "tel")}
      ${field("Company", "company", "text")}
      ${field("Property State", "state", "text", true)}
      ${field("Property Type", "propertyType", "select", true, "<option>Single-Family Investment</option><option>Multifamily</option><option>Commercial</option><option>Mixed-Use</option><option>Land / Development</option><option>Other Business-Purpose Real Estate</option>")}
      ${field("Requested Amount", "requestedAmount", "text", true)}
      ${field("Financing Purpose", "purpose", "select", true, "<option>Acquisition</option><option>Bridge</option><option>Construction</option><option>Rehabilitation</option><option>Refinance</option><option>Recapitalization</option><option>Other</option>")}
      ${field("Desired Closing Date", "closingDate", "text")}
      ${field("Existing Lien Position", "lienPosition", "text")}
      ${field("Scenario Summary and Exit", "message", "textarea", true)}
      ${consentField()}
    </div>
    <div class="form-actions">
      <button type="submit" class="corp-btn">Submit Scenario ${arrow(false)}</button>
      <span class="form-note">Do not submit sensitive documents. Review is not an application or commitment to lend.</span>
    </div>
  </form>`;
}

function corporateInquiryForm() {
  return `<form class="corp-form js-contact-form js-track-form" name="corporate-inquiry" method="POST" action="/thank-you" data-netlify="true" netlify-honeypot="bot-field">
    <input type="hidden" name="form-name" value="corporate-inquiry">${trackingFields}
    ${honeypotField}
    <div class="form-grid">
      <div class="field field--full">
        <label for="contact-inquiryType">Inquiry Track <span class="req" aria-hidden="true">*</span></label>
        <select id="contact-inquiryType" name="inquiryType" required aria-required="true">
          <option value="">Select inquiry track</option>
          <option value="Institutional Capital Mandate ($2M+)">Institutional Capital Mandate ($2M+)</option>
          <option value="Lender / Fund Buy-Box">Lender / Fund Buy-Box</option>
          <option value="Conference / Media Partnership">Conference / Media Partnership</option>
          <option value="Strategic Partnership">Strategic Partnership</option>
          <option value="Press">Press</option>
        </select>
      </div>
      ${field("Name", "name", "text", true, "", "contact")}
      ${field("Business Email", "email", "email", true, "", "contact")}
      ${field("Phone", "phone", "tel", false, "", "contact")}
      ${field("Company / Organization", "company", "text", false, "", "contact")}
      ${field("Inquiry Summary", "message", "textarea", true, "", "contact")}
      ${consentField()}
    </div>
    <div class="form-actions">
      <button type="submit" class="corp-btn">Send Inquiry ${arrow(false)}</button>
      <span class="form-note">Routed directly to Pegasus leadership. Do not submit sensitive financial documents.</span>
    </div>
  </form>`;
}

function conferenceMeetingForm(event) {
  const windowOptions = event.meetingWindows.map(w => `<option>${escape(w)}</option>`).join("");
  return `<form class="corp-form js-contact-form js-track-form" name="conference-meeting" method="POST" action="/thank-you" data-netlify="true" netlify-honeypot="bot-field">
    <input type="hidden" name="form-name" value="conference-meeting"><input type="hidden" name="inquiryType" value="${escape(event.inquiryLabel)}"><input type="hidden" name="eventSlug" value="${escape(event.slug)}">${trackingFields}
    ${honeypotField}
    <div class="form-grid">
      ${field("Name", "name", "text", true, "", "event")}
      ${field("Business Email", "email", "email", true, "", "event")}
      ${field("Phone", "phone", "tel", false, "", "event")}
      ${field("Company / Organization", "company", "text", true, "", "event")}
      ${field("Role / Focus", "role", "select", true, "<option>Digital Infrastructure Developer / Sponsor</option><option>Private Credit / Infrastructure Fund</option><option>Family Office / Institutional Investor</option><option>Conference / Media Partner</option><option>Engineering / Power / Construction Partner</option><option>Other</option>", "event")}
      ${field("Preferred Meeting Window", "meetingWindow", "select", true, windowOptions, "event")}
      ${field("Discussion Topic or Interview Focus", "message", "textarea", true, "", "event")}
      ${consentField()}
    </div>
    <div class="form-actions">
      <button type="submit" class="corp-btn">Request a Meeting ${arrow(false)}</button>
      <span class="form-note">Direct scheduling with Anatoliy Kanevsky. No commitment is created.</span>
    </div>
  </form>`;
}

const businessStatusLabels = {
  "capital-network": "Operating Platform",
  "direct-lending": "Developing Initiative",
  "private-network": "Educational Initiative"
};

const homeBusinessRows = businessLines.map((b, idx) => `<li><a href="${escape(b.destination)}"${b.external ? externalAttrs : ""}>
      <span class="bi-num">0${idx + 1}</span>
      <span class="bi-name">${escape(b.name)}</span>
      <span class="bi-focus">${escape(b.focus)}</span>
      <span class="bi-status">${escape(businessStatusLabels[b.id] || "Initiative")}</span>
      ${arrow(b.external)}
    </a></li>`).join("\n      ");

const articlePath = article => "/insights/" + article.slug;
const editorialRows = editorialArticles.map(article => `<li><a href="${escape(articlePath(article))}">
      <span class="news-type">Perspective</span><span class="news-title">${escape(article.title)}</span>${arrow(false)}
    </a></li>`);
const mediaRows = mediaItems.map(m => `<li><a href="${escape(m.destination)}"${externalAttrs}>
      <span class="news-type">${escape(m.type)}</span><span class="news-title">${escape(m.title)}</span>${arrow(true)}
    </a></li>`);
const newsIndex = `<ul class="news-index">${[...editorialRows, ...mediaRows].join("")}</ul>`;

const principlesGridHtml = '<div class="principles-grid">' + principles.map((p, idx) =>
  `<article class="principle-item"><span class="principle-num">0${idx + 1}</span><h3>${escape(p.title)}</h3><p>${escape(p.explanation)}</p></article>`
).join("") + "</div>";

const partnerGridHtml = '<div class="factor-grid">' + partnershipAreas.map((area, idx) =>
  `<article class="factor-item"><span class="factor-num">0${idx + 1}</span><h3>${escape(area)}</h3></article>`
).join("") + "</div>";

const speakingGridHtml = '<div class="speaking-grid">' + speakingTopics.map(t =>
  `<article class="speaking-item"><h3>${escape(t.title)}</h3><p>${escape(t.description)}</p></article>`
).join("") + "</div>";

const aaplEventSchema = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: "AAPL 17th Annual Conference",
  startDate: "2026-11-09",
  endDate: "2026-11-10",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  location: {
    "@type": "Place",
    name: "Caesars Palace Conference Center",
    address: {
      "@type": "PostalAddress",
      streetAddress: "3570 Las Vegas Boulevard South",
      addressLocality: "Las Vegas",
      addressRegion: "NV",
      postalCode: "89109",
      addressCountry: "US"
    }
  },
  url: "https://aaplonline.com/conference/"
};

const leadArticle = editorialArticles[0];
const leadEvent = conferenceHubs[0];
const pcnBiz = businessLines.find(b => b.id === "capital-network");
const dlBiz = businessLines.find(b => b.id === "direct-lending");
const ppnBiz = businessLines.find(b => b.id === "private-network");

function buildHomeBody() {
  const masthead = `<section class="home-masthead" aria-labelledby="page-title">
      <div class="wrap masthead-grid">
        <div class="masthead-title">
          <p class="eyebrow">${escape(group.name)} · Corporate Overview</p>
          <h1 id="page-title">${escape(group.shortName)}</h1>
          <p class="masthead-lead">${escape(group.seoDescription)}</p>
        </div>
        <div class="masthead-desk">
          <div class="masthead-actions">
            <a class="corp-btn" href="https://pegasuscapitalnetwork.com/?utm_source=pegasuslendersgroup&amp;utm_medium=hero"${externalAttrs}>Explore Capital Network ${arrow(true)}</a>
            <a class="corp-btn corp-btn--secondary" href="/financing-scenarios">Direct Capital Desk ${arrow(false)}</a>
          </div>
          <div class="masthead-meta">
            <a href="tel:${group.phone}">${group.phoneLabel}</a>
            <span aria-hidden="true">·</span>
            <a href="mailto:${escape(group.email)}">${escape(group.email)}</a>
          </div>
        </div>
      </div>
    </section>`;

  const pcnLinks = [
    ...ecosystemLinks.map(l => ({ label: l.label, destination: l.destination })),
    { label: "Loan Calculators", destination: "https://pegasuscapitalnetwork.com/calculators?utm_source=pegasuslendersgroup&utm_medium=ecosystem" }
  ].map(l => `<a href="${escape(l.destination)}"${externalAttrs}>${escape(l.label)} ${arrow(true)}</a>`).join("\n              ");

  const unitEntries = `<article class="unit-entry">
            <div class="unit-entry__meta">
              <span class="mono-tag">01</span>
              <span class="status-tag status-tag--live">Operating Platform · Live</span>
            </div>
            <h3><a href="${escape(pcnBiz.destination)}"${externalAttrs}>${escape(pcnBiz.name)} ${arrow(true)}</a></h3>
            <p>${escape(pcnBiz.description)}</p>
            <div class="unit-entry__links">
              ${pcnLinks}
            </div>
          </article>
          <article class="unit-entry">
            <div class="unit-entry__meta">
              <span class="mono-tag">02</span>
              <span class="status-tag">Developing Initiative</span>
            </div>
            <h3><a href="${escape(dlBiz.destination)}">${escape(dlBiz.name)} ${arrow(false)}</a></h3>
            <p>${escape(dlBiz.description)}</p>
            <div class="unit-entry__links">
              <a href="/financing-scenarios">Structured Scenarios ($2M+) ${arrow(false)}</a>
              <a href="/capital-providers">Capital Providers ${arrow(false)}</a>
              <a href="${escape(privateInvestors.destination)}"${externalAttrs}>Private Investors ${arrow(true)}</a>
            </div>
          </article>
          <article class="unit-entry">
            <div class="unit-entry__meta">
              <span class="mono-tag">03</span>
              <span class="status-tag">Educational Initiative</span>
            </div>
            <h3><a href="${escape(ppnBiz.destination)}"${externalAttrs}>${escape(ppnBiz.name)} ${arrow(true)}</a></h3>
            <p>${escape(ppnBiz.description)}</p>
            <p class="unit-boundary">Educational RWA frameworks · No securities offering or trading</p>
            <div class="unit-entry__links">
              <a href="${escape(ppnBiz.destination)}"${externalAttrs}>Visit the platform ${arrow(true)}</a>
            </div>
          </article>`;

  const deskLedgerRows = [
    { val: "2,900+", label: "Indexed Companies & Business Directory (PCN)", dest: "https://pegasuscapitalnetwork.com/?utm_source=pegasuslendersgroup&utm_medium=home_ledger" },
    { val: "179+", label: "Lending Programs & Loan Calculators", dest: "https://pegasuscapitalnetwork.com/calculators?utm_source=pegasuslendersgroup&utm_medium=home_ledger" },
    { val: "Live", label: "Infrastructure Deal Monitor", dest: "https://pegasuscapitalnetwork.com/infrastructure?utm_source=pegasuslendersgroup&utm_medium=home_ledger" },
    { val: "Active", label: "Construction Draw Inspections", dest: "https://pegasuscapitalnetwork.com/inspections?utm_source=pegasuslendersgroup&utm_medium=home_ledger" }
  ].map(r => `<li><a href="${escape(r.dest)}"${externalAttrs}>
                <span class="ledger-val">${escape(r.val)}</span>
                <span class="ledger-lbl">${escape(r.label)}</span>
                ${arrow(true)}
              </a></li>`).join("\n              ");

  const wireRows = mediaItems.slice(0, 4).map(m => `<li><a href="${escape(m.destination)}"${externalAttrs}>
                <span class="wire-type">${escape(m.type)}</span>
                <span class="wire-title">${escape(m.title)}</span>
                ${arrow(true)}
              </a></li>`).join("\n              ");

  const frontBand = `<section class="band band--white front-band" aria-label="Operating businesses, capital desk, and perspectives">
      <div class="wrap">
        <div class="front-grid">
          <div class="front-col front-col--units">
            <div class="col-head">
              <span class="col-head__kicker">01 / Operating Businesses</span>
              ${textLink("/businesses", "Architecture")}
            </div>
            ${unitEntries}
          </div>
          <div class="front-col front-col--desk">
            <div class="col-head">
              <span class="col-head__kicker">02 / Capital Desk &amp; Tools</span>
              ${textLink("/credit-criteria", "Credit criteria")}
            </div>
            <figure class="editorial-plate">
              <img src="/assets/corporate-architecture-v1.webp" alt="Modern commercial real estate architecture" width="760" height="330">
              <figcaption>Real Estate Capital · Construction · Infrastructure</figcaption>
            </figure>
            <div class="desk-block">
              <p class="desk-block__kicker">Track 1 · PLG Direct Desk ($2M+)</p>
              <h3>Human-led review for structured mandates.</h3>
              <p>Ground-up construction, bridge, recapitalization, and commercial real-asset scenarios reviewed directly with confidential criteria-based alignment. No automated approvals or unlicensed referral fees.</p>
              <div class="unit-entry__links">
                <a href="/financing-scenarios">Submit a Scenario ($2M+) ${arrow(false)}</a>
                <a href="/capital-providers">Publish Buy-Box ${arrow(false)}</a>
              </div>
            </div>
            <div class="ledger-block">
              <p class="desk-block__kicker">Track 2 · Self-Serve Platform Ledger</p>
              <ul class="front-ledger">
              ${deskLedgerRows}
              </ul>
            </div>
          </div>
          <div class="front-col front-col--wire">
            <div class="col-head">
              <span class="col-head__kicker">03 / Perspectives &amp; Wire</span>
              ${textLink("/insights", "All insights")}
            </div>
            <article class="lead-story">
              <div class="lead-story__meta">${escape(leadArticle.category)} · ${escape(leadArticle.dateLabel)}</div>
              <h3><a href="${escape(articlePath(leadArticle))}">${escape(leadArticle.title)}</a></h3>
              <p>${escape(leadArticle.summary)}</p>
              ${textLink(articlePath(leadArticle), "Read perspective")}
            </article>
            <div class="wire-block">
              <div class="wire-block__label">Media &amp; Platform Wire</div>
              <ul class="wire-list">
              ${wireRows}
              </ul>
            </div>
            <aside class="forum-callout" aria-label="Upcoming conference engagement">
              <p class="forum-callout__kicker">Upcoming · ${escape(leadEvent.conferenceDates)} · ${escape(leadEvent.location)}</p>
              <h3>${escape(leadEvent.name)}</h3>
              <p>Anatoliy Kanevsky on-site February 6–9, 2027 for digital infrastructure capital meetings and Pegasus News interviews.</p>
              <a class="forum-callout__link" href="${escape(leadEvent.path)}">Conference Hub &amp; Meetings ${arrow(false)}</a>
            </aside>
          </div>
        </div>
      </div>
    </section>`;

  const principlesStripHtml = '<div class="principles-strip">' + principles.map((p, idx) =>
    `<article class="principle-item"><span class="principle-num">0${idx + 1}</span><h3>${escape(p.title)}</h3><p>${escape(p.explanation)}</p></article>`
  ).join("") + "</div>";

  const mandateBand = band("slate", `<div class="mandate-head">
      <div>
        <p class="eyebrow">04 / Mandate &amp; Governance</p>
        <h2>Built for long-term execution.</h2>
      </div>
      <div class="mandate-copy">
        <p class="lead-copy">Pegasus Lenders Group is the corporate center of a developing ecosystem of business networks, private real estate credit initiatives, and financial platforms—grounded in practical underwriting, construction discipline, and durable commercial relationships.</p>
        <div class="action-row">
          ${textLink("/about", "About The Group")}
          ${textLink("/leadership", "Leadership")}
          ${textLink("/development-experience", "Development Experience")}
          ${textLink("/disclosures", "Regulatory disclosures")}
        </div>
      </div>
    </div>
    ${principlesStripHtml}`, { compact: true, ariaLabel: "Corporate mandate and governance principles" });

  const engagementBand = band("white", `<div class="audience-strip">
      <div class="audience-col">
        <span class="mono-tag">Institutional Capital</span>
        <h3>Capital Providers &amp; Funds</h3>
        <p>Share your lending buy-box criteria across bridge, construction, commercial, and multifamily mandates, with optional verification in the Pegasus Capital Network directory.</p>
        ${textLink("/capital-providers", "Publish lending criteria")}
      </div>
      <div class="audience-col">
        <span class="mono-tag">California Real Estate</span>
        <h3>Private Investors</h3>
        <p>${escape(privateInvestors.intro)}</p>
        ${textLink(privateInvestors.destination, privateInvestors.action, true)}
      </div>
      <div class="audience-col audience-col--desk">
        <span class="mono-tag">Executive &amp; Media Desk</span>
        <h3>Corporate, Partnerships &amp; Press</h3>
        <div class="desk-contacts">
          <a href="mailto:${escape(group.email)}">${escape(group.email)}</a>
          <a href="mailto:${escape(group.partnershipsEmail)}">${escape(group.partnershipsEmail)}</a>
          <a href="tel:${group.phone}">${group.phoneLabel}</a>
        </div>
        <div class="action-row">
          <a class="corp-btn" href="/contact">Submit Inquiry ${arrow(false)}</a>
          ${textLink("/press-and-media", "Press & Media")}
        </div>
      </div>
    </div>`, { compact: true, ariaLabel: "Institutional engagement and corporate press desk" });

  return masthead + frontBand + mandateBand + engagementBand;
}

function buildBusinessesBody() {
  const jumpRail = `<nav class="jump-rail" aria-label="Business lines index">
          <a href="#capital-network">01 · Pegasus Capital Network</a>
          <a href="#direct-lending">02 · Pegasus Direct Lending</a>
          <a href="#private-network">03 · Pegasus Private Network</a>
          <a href="#structure-matrix">04 · Structure Matrix</a>
        </nav>`;

  const pcnMetricGrid = ecosystemMetrics.map(m => `<a class="unit-metric" href="${escape(m.destination)}"${externalAttrs}>
          <span class="scale-value">${escape(m.value)}</span>
          <span class="scale-label">${escape(m.label)}</span>
        </a>`).join("\n        ");

  const pcnModuleList = ecosystemLinks.map(l => `<li><a href="${escape(l.destination)}"${externalAttrs}><span>${escape(l.label)}</span>${arrow(true)}</a></li>`).join("");

  const dossier01 = band("white", `<div class="split-7-5">
      <div class="dossier-copy">
        <span class="dossier-status">01 · Operating Platform · Live</span>
        <h2>${escape(pcnBiz.name)}</h2>
        <p>${escape(pcnBiz.description)}</p>
        <ul class="cap-list">
          <li><strong>Business &amp; Lender Directory</strong><span>Verified profiles &amp; 2025 HMDA rankings</span></li>
          <li><strong>Self-Serve Deal Tools</strong><span>DSCR, bridge, flip &amp; construction calculators</span></li>
          <li><strong>Infrastructure Deal Monitor</strong><span>Powered land, equipment &amp; live mandates</span></li>
          <li><strong>Construction Inspections</strong><span>Independent draw inspectors by ZIP code</span></li>
        </ul>
        <div class="action-row">
          <a class="corp-btn" href="${escape(pcnBiz.destination)}"${externalAttrs}>${escape(pcnBiz.label)} ${arrow(true)}</a>
        </div>
      </div>
      <aside class="unit-ledger" aria-label="Pegasus Capital Network operating scale">
        <div class="unit-ledger__head">Verified Operating Scale · PCN</div>
        <div class="unit-metrics">
        ${pcnMetricGrid}
        </div>
        <div class="unit-modules">
          <div class="unit-modules__label">Direct Platform Modules</div>
          <ul>${pcnModuleList}</ul>
        </div>
      </aside>
    </div>`, { id: "capital-network", extraClass: "dossier-section" });

  const dossier02 = band("slate", `<div class="split-5-7">
      <div class="routing-ledger">
        <div class="routing-ledger__head">Direct Lending Pathways</div>
        <ul>
          <li><a href="/financing-scenarios"><span><strong>Sponsors &amp; Borrowers ($2M+)</strong><small>Structured bridge, construction &amp; commercial scenarios</small></span>${arrow(false)}</a></li>
          <li><a href="/capital-providers"><span><strong>Lenders, Funds &amp; Family Offices</strong><small>Confidential buy-box criteria &amp; directory alignment</small></span>${arrow(false)}</a></li>
          <li><a href="${escape(privateInvestors.destination)}"${externalAttrs}><span><strong>Private Investors</strong><small>Real estate secured lending overview &amp; evaluation</small></span>${arrow(true)}</a></li>
        </ul>
        <div class="routing-ledger__foot">
          ${textLink("/credit-criteria", "Credit criteria")}
          ${textLink("/how-it-works", "Five-step process")}
        </div>
      </div>
      <div class="dossier-copy">
        <span class="dossier-status">02 · Developing Initiative</span>
        <h2>${escape(dlBiz.name)}</h2>
        <p>${escape(dlBiz.description)}</p>
        <p>Current inquiries are handled through a direct, human-led capital-relationship desk with clear regulatory boundaries—no automated approvals, custody of funds, or unlicensed referral fees.</p>
        <div class="action-row">
          <a class="corp-btn" href="${escape(dlBiz.destination)}">${escape(dlBiz.label)} ${arrow(false)}</a>
          ${textLink("/disclosures", "Regulatory boundaries")}
        </div>
      </div>
    </div>`, { id: "direct-lending", extraClass: "dossier-section" });

  const dossier03 = band("white", `<div class="split-7-5">
      <div class="dossier-copy">
        <span class="dossier-status">03 · Educational Initiative</span>
        <h2>${escape(ppnBiz.name)}</h2>
        <p>${escape(ppnBiz.description)}</p>
        <div class="action-row">
          <a class="corp-btn corp-btn--secondary" href="${escape(ppnBiz.destination)}"${externalAttrs}>${escape(ppnBiz.label)} ${arrow(true)}</a>
        </div>
      </div>
      <aside class="scope-ledger" aria-label="Pegasus Private Network scope boundaries">
        <h3>In Scope</h3>
        <ul>
          <li>Real-world asset (RWA) structural frameworks</li>
          <li>Future digital asset infrastructure research</li>
          <li>Public educational primers and concept documentation</li>
        </ul>
        <h3 class="scope-out">Out of Scope</h3>
        <ul>
          <li>No securities offering, solicitation, or token sale</li>
          <li>No trading venue, exchange, or asset custody</li>
          <li>No investment, legal, or tax advice</li>
        </ul>
      </aside>
    </div>`, { id: "private-network", extraClass: "dossier-section" });

  const matrixBand = band("navy-mid", `<div>
      <p class="eyebrow">04 / Governance &amp; Separation</p>
      <h2>Operating Structure Matrix</h2>
    </div>
    <div class="table-scroll">
      <table class="matrix-table">
        <thead>
          <tr>
            <th scope="col">Business Line</th>
            <th scope="col">Classification</th>
            <th scope="col">Primary Audience</th>
            <th scope="col">Core Function</th>
            <th scope="col">Destination</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Pegasus Capital Network</td>
            <td>Operating Platform</td>
            <td>Lenders, sponsors, brokers, inspectors, infrastructure &amp; AI operators</td>
            <td>Open business discovery, HMDA rankings, calculators, inspections &amp; live deal monitors</td>
            <td>${textLink(pcnBiz.destination, "pegasuscapitalnetwork.com", true)}</td>
          </tr>
          <tr>
            <td>Pegasus Direct Lending</td>
            <td>Developing Initiative</td>
            <td>Sponsors ($2M+), private credit funds, family offices &amp; private investors</td>
            <td>Human-led capital relationships, criteria screening &amp; private credit alignment</td>
            <td>${textLink(dlBiz.destination, "/direct-lending")}</td>
          </tr>
          <tr>
            <td>Pegasus Private Network</td>
            <td>Educational Initiative</td>
            <td>Real estate operators &amp; institutional researchers</td>
            <td>Educational materials on real-world asset structures and digital infrastructure</td>
            <td>${textLink(ppnBiz.destination, "pegasusprivatenetwork.com", true)}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="matrix-foot">Pegasus Capital Network is operated by Pegasus Lenders Group LLC. Affiliated or referenced operating platforms such as West Coast Capital Investment and California Residential Development Partners maintain separate legal roles and do not constitute a joint offering.</p>`, { id: "structure-matrix", extraClass: "dossier-section" });

  const routingBand = band("white", `<div class="audience-strip">
      <div class="audience-col">
        <h3>Sponsors ($2M+)</h3>
        <p>Submit a defined business-purpose financing scenario for human-led review by the Pegasus capital desk.</p>
        ${textLink("/financing-scenarios", "Submit a financing scenario")}
      </div>
      <div class="audience-col">
        <h3>Capital Providers</h3>
        <p>Share your lending buy-box criteria and optionally verify your company listing on Pegasus Capital Network.</p>
        ${textLink("/capital-providers", "Publish lending criteria")}
      </div>
      <div class="audience-col">
        <h3>Strategic Partners</h3>
        <p>Explore conference partnerships, institutional collaborations, and direct executive conversations.</p>
        ${textLink("/partnerships", "Explore partnerships")}
      </div>
    </div>`, { compact: true });

  return heading("Operating Architecture", "Businesses", "Three distinct initiatives under one holding structure—each with a defined mandate, operating boundary, and public destination.", jumpRail, "Businesses") +
    dossier01 + dossier02 + dossier03 + matrixBand + routingBand;
}

const pages = [
  {
    key: "home",
    file: "index.html",
    path: "/",
    title: group.shortName,
    fullTitle: group.seoTitle,
    description: group.seoDescription,
    sitemap: true,
    body: buildHomeBody()
  },
  {
    key: "about",
    file: "about.html",
    path: "/about",
    title: "The Group",
    description: "The corporate overview, purpose and principles of Pegasus Lenders Group LLC.",
    sitemap: true,
    body: heading(group.name, "The Group", "A shared long-term direction. Distinct operating businesses.", "", "The Group") +
      contentBand("Our approach", prose(
        paragraph("Pegasus Lenders Group is the corporate center of a developing ecosystem of business networks, real estate capital and financial platforms. Our purpose is to build enduring businesses through professional expertise, disciplined decision-making and meaningful commercial relationships.") +
        "<h2>How we are organized</h2>" +
        paragraph("Each business line has a defined role and public destination. The group provides a common direction while respecting the distinct functions, actual capabilities and responsibilities of its operating platforms.")
      ), "white") +
      contentBand("Our principles", principlesGridHtml, "slate") +
      contentBand("Stewardship & governance", prose(
        paragraph("Pegasus Lenders Group is led with a long-term institutional view rooted in hands-on mortgage finance and Los Angeles residential development experience. Every public boundary and operating distinction is documented transparently.") +
        '<div class="action-row">' + textLink("/businesses", "Operating architecture") + textLink("/leadership", "Leadership") + textLink("/development-experience", "Development experience") + textLink("/disclosures", "Regulatory disclosures") + "</div>"
      ), "white")
  },
  {
    key: "businesses",
    file: "businesses.html",
    path: "/businesses",
    title: "Businesses",
    description: "Explore the Pegasus business lines, operating architecture, structure matrix, and official platforms.",
    sitemap: true,
    body: buildBusinessesBody()
  },
  {
    key: "direct-lending",
    file: "direct-lending.html",
    path: "/direct-lending",
    title: "Pegasus Direct Lending",
    active: "businesses",
    description: "Explore Pegasus Direct Lending for private investors, submit a structured financing request or find lending tools on Pegasus Capital Network.",
    sitemap: true,
    body: heading("Businesses / Private real estate credit", "Pegasus Direct Lending", "Submit a financing request, explore lending tools or learn how private investors can evaluate a real estate loan.",
        '<div class="investor-jump">' + textLink("#private-investors", "For private investors") + '</div>', "Businesses / Direct Lending") +
      band("slate", financingTracks(true), { compact: true }) +
      contentBand("Capital relationships",
        prose(
          paragraph("Pegasus Direct Lending is being developed around real estate finance, hands-on development experience, and long-term institutional capital relationships. Current business-purpose financing inquiries and lender buy-box submissions continue through the Pegasus capital-relationship desk.") +
          '<div class="action-row">' +
            textLink("/financing-scenarios", "Structured financing scenarios ($2M+)") +
            textLink("/capital-providers", "Capital provider buy-box") +
            textLink("/how-it-works", "How the desk works") +
          "</div>" +
          '<div class="callout-box"><h3>Regulatory &amp; disclosure notice</h3><p>No securities offering, investment solicitation, loan commitment, automated approval, or unlicensed referral or success-fee arrangement is made through this website. Pegasus Lenders Group LLC is not a bank, depository institution, registered broker-dealer, investment adviser, crowdfunding portal, or mortgage loan originator. Any activity requiring licensing or registration is performed by the appropriate licensed party. Review our <a class="inline-link" href="/disclosures">Disclosures</a>.</p></div>'
        ), "white"
      )
  },
  {
    key: "leadership",
    file: "leadership.html",
    path: "/leadership",
    title: "Leadership",
    active: "about",
    description: "Leadership and founding experience of Anatoliy Kanevsky at Pegasus Lenders Group LLC.",
    sitemap: true,
    extraSchemas: [founderSchema],
    body: heading("The Group / Stewardship", "Leadership", "The ambition to create an institution that extends beyond any individual project.", "", "The Group / Leadership") +
      band("white", `<div class="split-5-7">
        <div>
          <div class="profile-head"><strong>${escape(founderProfile.name)}</strong><span>${escape(founderProfile.roleLabel)}</span></div>
          <p class="pull-quote">Enduring institutions are built through sound judgment, real execution, and accountable professional relationships.</p>
        </div>
        ${prose(
          paragraph("Anatoliy Kanevsky brings more than two decades of experience across mortgage finance and real estate development. His professional perspective is informed by practical work, changing market cycles and the responsibilities that come with building real businesses.") +
          "<h2>Founder’s perspective</h2>" +
          paragraph("Pegasus is being developed from a conviction that enduring businesses are built through sound judgment, integrity and genuine professional relationships. Its long-term direction is to bring together people who contribute their expertise, independent thinking and willingness to take responsibility.") +
          paragraph("The aim is to build a structure that can create lasting value beyond any single transaction, project or individual.")
        )}
      </div>`) +
      contentBand("Execution & press", prose(
        '<div class="action-row" style="margin-top:0">' +
          textLink("/development-experience", "Selected development experience") +
          textLink("/press-and-media", "Press bio & speaking topics") +
          textLink(founderProfile.linkedin, "LinkedIn profile", true) +
          textLink(founderProfile.youtube, "Pegasus News on YouTube", true) +
        "</div>"
      ), "slate", { compact: true })
  },
  {
    key: "press-and-media",
    file: "press-and-media.html",
    path: "/press-and-media",
    title: "Press & Media",
    description: "Executive biographies, speaking topics, Pegasus News YouTube channel, brand overview and conference media inquiries for Pegasus Lenders Group LLC.",
    sitemap: true,
    extraSchemas: [founderSchema],
    body: heading("Press, Speaking & Partnerships", "Press & Media", "Executive bios, speaking topics, Pegasus News programming, brand overview and conference media inquiries.", "", "Press & Media") +
      contentBand("Executive bio",
        `<div class="profile-head"><strong>${escape(founderProfile.name)}</strong><span>${escape(founderProfile.roleLabel)}</span></div>
        <div class="bio-grid">
          <div class="bio-block"><p class="bio-block__label">50-word biography</p><p>${escape(founderProfile.bio50)}</p></div>
          <div class="bio-block"><p class="bio-block__label">150-word biography</p><p>${escape(founderProfile.bio150)}</p></div>
        </div>
        <div class="action-row">
          ${textLink("/leadership", "Leadership overview")}
          ${textLink("/development-experience", "Development execution proof")}
          ${textLink(founderProfile.linkedin, "LinkedIn", true)}
        </div>`, "white"
      ) +
      contentBand("Speaking topics",
        `<p class="lead-copy">Anatoliy Kanevsky speaks at institutional real estate credit, private lending, and digital infrastructure conferences on practical market execution and capital formation.</p>${speakingGridHtml}`, "slate"
      ) +
      band("navy", `<div class="split-7-5">
        <div>
          <p class="eyebrow">Pegasus News · Video &amp; Interviews</p>
          <h2>Pegasus News on YouTube</h2>
          <p class="lead-copy" style="margin-top:16px">Pegasus News delivers executive interviews, conference floor coverage, and market commentary across private real estate credit, construction execution, and digital infrastructure finance.</p>
          <div class="action-row">
            ${textLink(founderProfile.youtube, "Visit Pegasus News YouTube channel", true)}
            ${textLink("https://youtu.be/JOvxuvzWVqc", "Watch Pegasus Capital Network introduction", true)}
            ${textLink("/events/metro-connect-2027", "Metro Connect USA 2027 hub")}
            ${textLink("/events/bpcon-2027", "BPCON2027 hub")}
          </div>
        </div>
        <div class="desk-col" style="padding:24px 0 0;border-top-color:var(--gold)">
          <div class="desk-kicker">Conference &amp; Press Coverage</div>
          <h3>${escape(leadEvent.name)}</h3>
          <p>${escape(leadEvent.conferenceDates)} · ${escape(leadEvent.location)}. On-site leadership availability ${escape(leadEvent.onsiteDates)}.</p>
          ${textLink(leadEvent.path, "Schedule an on-site interview")}
        </div>
      </div>`) +
      contentBand("Brand summary",
        `<div class="brand-grid">
          <div class="brand-col"><h3>Pegasus Lenders Group LLC (PLG)</h3><p>Corporate parent brand, institutional leadership, press desk, and human-led capital-relationship desk for structured $2M+ scenarios and lender buy boxes.</p></div>
          <div class="brand-col"><h3>Pegasus Capital Network (PCN)</h3><p>Open industry platform operated by Pegasus Lenders Group LLC featuring 2,900+ indexed companies across 47+ U.S. states, 179+ lending programs, loan calculators, the live Infrastructure Deal Monitor, and Construction Inspections.</p></div>
          <div class="brand-col"><h3>Pegasus Private Network (PPN)</h3><p>Educational initiative focused on real-world asset concepts and future digital asset infrastructure frameworks. Informational only; no securities offering or trading.</p></div>
        </div>`, "white"
      ) +
      contentBand("Media & conference inquiries", prose(
        paragraph("For conference media partnerships, keynote or panel invitations, press requests, and approved high-resolution brand marks, contact our partnerships desk directly.") +
        `<p><a class="contact-email" href="mailto:${escape(group.partnershipsEmail)}">${escape(group.partnershipsEmail)}</a></p>` +
        `<p><a class="contact-email" href="tel:${group.phone}">${group.phoneLabel}</a></p>` +
        '<div class="action-row">' +
          textLink("https://pegasuscapitalnetwork.com/media-kit?utm_source=pegasuslendersgroup&utm_medium=press", "PCN Media & Partner Kit", true) +
          textLink("/events/metro-connect-2027", "Metro Connect USA 2027 meetings") +
          textLink("/events/bpcon-2027", "BPCON2027 meetings") +
          textLink("/contact", "Submit a structured inquiry") +
        "</div>"
      ), "slate", { compact: true })
  },
  {
    key: "insights",
    file: "insights.html",
    path: "/insights",
    title: "Insights",
    description: "Public perspectives, videos and network publications from Pegasus.",
    sitemap: true,
    body: heading("Pegasus Perspectives", "Insights", "Perspectives on capital, business, technology and the real economy.", "", "Insights") +
      band("white", `<div class="split-4-8">
        <div>
          <p class="eyebrow">Featured Perspective</p>
          <p class="persp-meta">${escape(leadArticle.category)} · ${escape(leadArticle.dateLabel)}</p>
        </div>
        <div class="persp-lead">
          <h2>${escape(leadArticle.title)}</h2>
          <p>${escape(leadArticle.summary)}</p>
          ${textLink(articlePath(leadArticle), "Read full perspective")}
        </div>
      </div>`) +
      contentBand("Media and publications", newsIndex, "slate")
  },
  {
    key: "partnerships",
    file: "partnerships.html",
    path: "/partnerships",
    title: "Partnerships",
    description: "Strategic and professional collaboration with Pegasus Lenders Group.",
    sitemap: true,
    body: heading("Working with Pegasus", "Partnerships", "For professionals who want to build lasting business relationships.", "", "Partnerships") +
      contentBand("Collaboration", prose(
        paragraph("We welcome experienced professionals and organizations that want to contribute to the development of long-term businesses. We value knowledge, independent thinking, existing professional relationships and the ability to execute.")
      ), "white", { compact: true }) +
      contentBand("Areas of collaboration", partnerGridHtml, "slate") +
      contentBand("How we engage", prose(
        paragraph("Every relationship begins with a substantive discussion about the opportunity, the contribution of each party and the responsibilities involved. Any commercial arrangements are subject to appropriate written agreements and applicable requirements.") +
        '<div class="action-row">' +
          textLink("/contact", "Contact the group") +
          textLink("/press-and-media", "Conference & media partnerships") +
          textLink("/events/metro-connect-2027", "Metro Connect USA 2027") +
          textLink("/events/bpcon-2027", "BPCON2027 (Denver)") +
        "</div>"
      ), "white", { compact: true })
  },
  {
    key: "contact",
    file: "contact.html",
    path: "/contact",
    title: "Contact",
    description: "Corporate, institutional capital, media and strategic partnership inquiries for Pegasus Lenders Group LLC.",
    sitemap: true,
    includeScript: true,
    body: heading(group.name, "Contact", "Corporate, institutional capital, media and strategic partnership inquiries.", "", "Contact") +
      band("white", `<div class="split-5-7">
        <div>
          <p class="eyebrow">Direct Channels</p>
          <ul class="meta-list">
            <li><strong>General &amp; Corporate</strong><a class="contact-email" href="mailto:${escape(group.email)}">${escape(group.email)}</a></li>
            <li><strong>Press &amp; Conferences</strong><a class="contact-email" href="mailto:${escape(group.partnershipsEmail)}">${escape(group.partnershipsEmail)}</a></li>
            <li><strong>Telephone</strong><a class="contact-email" href="tel:${group.phone}">${group.phoneLabel}</a></li>
          </ul>
          <div class="action-row">
            ${textLink("/financing-scenarios", "Financing scenario intake")}
            ${textLink("/capital-providers", "Publish lending criteria")}
            ${textLink("/press-and-media", "Press & Media kit")}
          </div>
        </div>
        <div>
          <p class="eyebrow">Corporate Inquiry Routing</p>
          ${corporateInquiryForm()}
        </div>
      </div>`)
  },
  {
    key: "capital-providers",
    file: "capital-providers.html",
    path: "/capital-providers",
    title: "Capital Providers",
    fullTitle: "Capital Providers — Pegasus Lenders Group",
    active: "businesses",
    description: "Private lenders and real estate capital providers can publish their lending criteria for confidential, criteria-based opportunity matching.",
    sitemap: true,
    includeScript: true,
    body: heading("Capital Providers", "Publish your lending criteria.", "Tell Pegasus what you want to fund. We use your criteria to evaluate institutional fit—and optionally verify your public company profile on Pegasus Capital Network.", "", "Businesses / Capital Providers") +
      contentBand("Dual-track lender paths",
        `<div class="track-grid">
          <article class="track-card track-card--primary">
            <p class="eyebrow">Track 1 · PLG Direct Desk</p>
            <h3>Confidential Institutional Buy-Box</h3>
            <p>Share your private lending appetite directly with Pegasus Lenders Group for individually reviewed, criteria-based capital conversations.</p>
            <ul class="check-list">
              <li>States, markets and loan or check ranges</li>
              <li>Property types, maximum leverage, term and lien position</li>
              <li>Direct human-led review before any introduction</li>
            </ul>
            <div class="track-card__actions">${textLink("#criteria-form", "Publish your buy box below")}</div>
          </article>
          <article class="track-card">
            <p class="eyebrow">Track 2 · Pegasus Capital Network</p>
            <h3>Self-Serve Directory &amp; Live Deal Flow</h3>
            <p>Maintain a public presence across 2,900+ indexed industry companies, browse active scenarios, and engage directly with borrowers and sponsors.</p>
            <ul class="check-list">
              <li>Verify or claim your company listing in the U.S. Lender Directory</li>
              <li>Explore live deal flow, HMDA rankings and market tools</li>
              <li>Use the opt-in checkbox below to request profile setup in parallel</li>
            </ul>
            <div class="track-card__actions">
              ${textLink("https://pegasuscapitalnetwork.com/lenders?utm_source=pegasuslendersgroup&utm_medium=capital_providers", "Lender Directory", true)}
              ${textLink("https://pegasuscapitalnetwork.com/claim?utm_source=pegasuslendersgroup&utm_medium=capital_providers", "Claim company profile", true)}
            </div>
          </article>
        </div>` +
        `<div class="check-grid">
          <div><h3>What we capture</h3><ul class="check-list"><li>Markets and states</li><li>Loan or check range</li><li>Property types</li><li>Maximum leverage</li><li>Term and lien position</li></ul></div>
          <div><h3>What you receive</h3><ul class="check-list"><li>Defined property and purpose</li><li>Capital requirement and timing</li><li>Sponsor and execution context</li><li>Exit or repayment pathway</li><li>Direct human-led discussion</li></ul></div>
        </div>`, "white"
      ) +
      contentBand("Capital provider profile",
        `<div id="criteria-form">${capitalProviderForm("Website", true)}</div>`,
        "slate"
      )
  },
  {
    key: "financing-scenarios",
    file: "financing-scenarios.html",
    path: "/financing-scenarios",
    title: "Submit a Financing Scenario",
    fullTitle: "Submit a Financing Scenario — Pegasus Lenders Group",
    active: "businesses",
    description: "Submit a concise real estate financing scenario for individual review across bridge, construction, acquisition, rehabilitation, multifamily, and commercial capital.",
    sitemap: true,
    includeScript: true,
    body: heading("Sponsors & Borrowers", "Submit a defined financing scenario.", "Choose the right path for your capital request: structured institutional scenarios ($2M+) for the PLG direct desk, or self-serve calculators and live directory matching on Pegasus Capital Network.", "", "Businesses / Financing Scenarios") +
      contentBand("Dual-track triage",
        financingTracks(false) +
        `<div class="check-grid">
          <div><h3>Strong submissions include</h3><ul class="check-list"><li>Property and location</li><li>Purpose and requested amount</li><li>Current basis and existing debt</li><li>Sponsor experience</li><li>Closing timeline and exit</li></ul></div>
          <div><h3>Do not submit here</h3><ul class="check-list"><li>Tax returns or bank statements</li><li>Government identification</li><li>Account or Social Security numbers</li><li>Confidential legal documents</li><li>Unredacted borrower records</li></ul></div>
        </div>`, "white"
      ) +
      contentBand("Direct desk intake ($2M+)",
        `<div id="scenario-form">${financingScenarioForm()}</div>` +
        '<div class="callout-box"><h3>Important boundaries</h3><p>Submission is not a loan application, approval, commitment, securities offering, or promise of financing. Pegasus Lenders Group LLC does not charge unlicensed referral or success fees and is not a bank, broker-dealer, investment adviser, or mortgage loan originator. See full <a class="inline-link" href="/disclosures">Disclosures</a>.</p></div>',
        "slate"
      )
  },
  {
    key: "credit-criteria",
    file: "credit-criteria.html",
    path: "/credit-criteria",
    title: "Private Credit Criteria",
    fullTitle: "Private Credit Criteria — Pegasus Lenders Group",
    active: "businesses",
    description: "How Pegasus Lenders Group reviews private real estate credit scenarios: collateral, basis, leverage, sponsor experience, timing, and exit.",
    sitemap: true,
    body: heading("Private Credit Criteria", "What comes before a capital conversation.", "Every scenario is reviewed individually. These are screening factors, not published lending guidelines or a commitment to fund.", "", "Businesses / Credit Criteria") +
      contentBand("Capital focus",
        `<div class="factor-grid">
          <article class="factor-item"><span class="factor-num">01</span><h3>Bridge</h3><p>Time-sensitive acquisition, transition, or payoff scenarios.</p></article>
          <article class="factor-item"><span class="factor-num">02</span><h3>Construction</h3><p>Ground-up, completion, and substantial rehabilitation capital.</p></article>
          <article class="factor-item"><span class="factor-num">03</span><h3>Acquisition</h3><p>Business-purpose real estate purchases with a defined execution plan.</p></article>
          <article class="factor-item"><span class="factor-num">04</span><h3>Multifamily</h3><p>Apartment acquisition, repositioning, renovation, and recapitalization.</p></article>
          <article class="factor-item"><span class="factor-num">05</span><h3>Commercial</h3><p>Selected owner-user, investment, mixed-use, and transitional assets.</p></article>
          <article class="factor-item"><span class="factor-num">06</span><h3>Structured Capital</h3><p>Preferred or project-specific structures reviewed individually.</p></article>
        </div>`, "white"
      ) +
      contentBand("Screening factors",
        `<div class="factor-grid">
          <article class="factor-item"><span class="factor-num">01</span><h3>Collateral</h3><p>Asset type, location, condition, title, and marketability.</p></article>
          <article class="factor-item"><span class="factor-num">02</span><h3>Basis</h3><p>Purchase price, current investment, budget, and verified uses.</p></article>
          <article class="factor-item"><span class="factor-num">03</span><h3>Leverage</h3><p>Requested proceeds relative to as-is value, cost, and completed value.</p></article>
          <article class="factor-item"><span class="factor-num">04</span><h3>Execution</h3><p>Sponsor experience, team, approvals, construction plan, and controls.</p></article>
          <article class="factor-item"><span class="factor-num">05</span><h3>Timing</h3><p>Closing need, project milestones, term, extension, and capital duration.</p></article>
          <article class="factor-item"><span class="factor-num">06</span><h3>Exit</h3><p>Sale, refinance, stabilization, repayment source, and downside plan.</p></article>
        </div>` +
        '<div class="action-row">' +
          textLink("/financing-scenarios", "Submit a financing scenario") +
          textLink("/capital-providers", "Publish your lending criteria") +
          textLink("/how-it-works", "How the process works") +
        "</div>", "slate"
      )
  },
  {
    key: "how-it-works",
    file: "how-it-works.html",
    path: "/how-it-works",
    title: "How It Works",
    fullTitle: "How It Works — Pegasus Lenders Group",
    active: "businesses",
    description: "A direct, human-led process connecting defined real estate financing scenarios with relevant private capital relationships.",
    sitemap: true,
    body: heading("How It Works", "Direct relationships. Defined steps.", "Pegasus is not a public securities marketplace, automated approval system, or payment platform.", "", "Businesses / How It Works") +
      contentBand("Five-step review",
        `<div class="factor-grid">
          <article class="factor-item"><span class="factor-num">01</span><h3>Introduce</h3><p>A capital provider publishes criteria or a sponsor submits a defined scenario.</p></article>
          <article class="factor-item"><span class="factor-num">02</span><h3>Screen</h3><p>Pegasus reviews fit, missing facts, timing, and the appropriate relationship path.</p></article>
          <article class="factor-item"><span class="factor-num">03</span><h3>Match</h3><p>Only relevant criteria and scenarios advance to a direct conversation.</p></article>
          <article class="factor-item"><span class="factor-num">04</span><h3>Discuss</h3><p>The parties review structure, diligence needs, and whether to proceed.</p></article>
          <article class="factor-item"><span class="factor-num">05</span><h3>Document</h3><p>Any loan, investment, or project relationship is documented by the appropriate parties.</p></article>
        </div>`, "white"
      ) +
      contentBand("Boundaries",
        `<div class="check-grid">
          <div><h3>What this site does not do</h3><ul class="check-list"><li>No automatic loan approvals</li><li>No securities checkout</li><li>No custody of funds</li><li>No guaranteed matching</li></ul></div>
          <div><h3>Compliance guardrails</h3><ul class="check-list"><li>No investment advice</li><li>No public deal negotiation</li><li>No sensitive-document upload</li><li>No commitment through a form</li></ul></div>
        </div>` +
        '<div class="action-row">' +
          textLink("/financing-scenarios", "Submit a financing scenario") +
          textLink("/capital-providers", "Publish lending criteria") +
          textLink("/disclosures", "Read disclosures") +
        "</div>", "slate"
      )
  },
  {
    key: "development-experience",
    file: "development-experience.html",
    path: "/development-experience",
    title: "Development Experience",
    fullTitle: "Development Experience — Pegasus Lenders Group",
    active: "about",
    description: "Selected Los Angeles residential development experience demonstrating hands-on construction and execution background behind Pegasus.",
    sitemap: true,
    body: heading("Real-World Execution", "Selected development experience.", "Pegasus is informed by hands-on residential development and construction execution in Los Angeles. These project references illustrate execution background, not a loan track record or investment offering.", "", "The Group / Development Experience") +
      contentBand("Los Angeles projects",
        `<div class="proof-grid">
          <article class="proof-card">
            <figure class="proof-card__media"><picture><source type="image/webp" srcset="/public/images/projects/hollyline/hollyline-exterior-960.webp"><img src="/public/images/projects/hollyline/hollyline-exterior.jpg" width="1600" height="1066" loading="lazy" alt="3802 Hollyline Avenue completed residence, Sherman Oaks"></picture></figure>
            <div class="proof-card__body"><div class="proof-card__meta"><h2>3802 Hollyline Avenue</h2><span class="status-badge">Completed</span></div><p class="proof-card__place">Sherman Oaks, Los Angeles</p></div>
          </article>
          <article class="proof-card">
            <figure class="proof-card__media"><picture><source type="image/webp" srcset="/public/images/projects/sky-lane/sky-lane-construction-03.webp"><img src="/public/images/projects/sky-lane/sky-lane-construction-03.jpeg" width="1152" height="1536" loading="lazy" alt="12275 Sky Lane under construction, Brentwood"></picture></figure>
            <div class="proof-card__body"><div class="proof-card__meta"><h2>12275 Sky Lane</h2><span class="status-badge">Under Construction</span></div><p class="proof-card__place">Brentwood, Los Angeles</p></div>
          </article>
        </div>` +
        '<div class="action-row">' +
          textLink("https://californiardp.com", "View California RDP", true) +
          textLink("/leadership", "Leadership") +
          textLink("/press-and-media", "Press & Media") +
        "</div>" +
        '<div class="callout-box"><p>Project references are limited proof of execution. Private ownership, financing, and non-public project information are not presented here, and this page is not a loan track record or investment offering.</p></div>',
        "white"
      )
  },
  {
    key: "aapl",
    file: "aapl.html",
    path: "/aapl",
    title: "AAPL Capital Partner Access",
    fullTitle: "AAPL Capital Partner Access — Pegasus Lenders Group",
    active: "partnerships",
    description: "AAPL 2026 follow-up: share your private real estate lending criteria for individual review.",
    sitemap: true,
    includeScript: true,
    extraSchemas: [aaplEventSchema],
    body: heading("AAPL 2026 Archive · November 9–10 · Las Vegas", "Let’s compare criteria, not business cards.", "The November 9–10, 2026 conference has concluded. Share your lending criteria for a direct follow-up conversation.", "", "Partnerships / AAPL Archive") +
      contentBand("Follow-up overview", prose(
        paragraph("Pegasus welcomes follow-up conversations with direct lenders, fund managers, family offices, servicers, and strategic partners across residential investment, multifamily, commercial, bridge, and construction capital.") +
        `<div class="check-grid">
          <div><h3>Bring your criteria</h3><ul class="check-list"><li>States and markets</li><li>Loan-size range</li><li>Property types</li><li>Leverage and lien position</li><li>Construction appetite</li></ul></div>
          <div><h3>Discussion topics</h3><ul class="check-list"><li>Defined scenarios</li><li>Relevant sponsor context</li><li>Clear capital requirements</li><li>Timing and exit facts</li><li>Direct follow-up</li></ul></div>
        </div>` +
        '<div class="action-row">' +
          textLink("#aapl-form", "Publish your buy box") +
          textLink("/events/metro-connect-2027", "Upcoming: Metro Connect USA 2027") +
          textLink("https://aaplonline.com/conference/", "AAPL conference details", true) +
        "</div>"
      ), "white") +
      contentBand("AAPL capital partner access",
        `<div id="aapl-form">${capitalProviderForm("AAPL 2026", false)}</div>`,
        "slate"
      )
  },
  {
    key: "privacy",
    file: "privacy.html",
    path: "/privacy",
    title: "Privacy",
    fullTitle: "Privacy — Pegasus Lenders Group",
    description: "Privacy practices for inquiries submitted to Pegasus Lenders Group.",
    sitemap: true,
    body: heading("Information Practices", "Privacy Policy", "Effective November 2, 2026.", "", "Legal / Privacy") +
      contentBand("Privacy practices", prose(
        "<h2>Information we collect</h2>" +
        paragraph("We collect the business contact and scenario information that you choose to submit, together with basic source and attribution data such as landing page, referrer, and campaign parameters.") +
        "<h2>How we use it</h2>" +
        paragraph("We use submitted information to review the requested business contact, evaluate potential relationship fit, prevent abuse, maintain records, and improve the website. We do not request sensitive personal financial documents through public forms.") +
        "<h2>Sharing and retention</h2>" +
        paragraph("Information may be shared with service providers that operate the website and with affiliated or professional parties when necessary to evaluate the specific request and permitted by law. Information is retained only as reasonably necessary for these purposes, legal obligations, and dispute prevention.") +
        "<h2>Your choices</h2>" +
        `<p>You may request correction or deletion of information you submitted by contacting <a class="inline-link" href="mailto:${escape(group.email)}">${escape(group.email)}</a>, subject to legal and operational retention requirements.</p>` +
        "<h2>Security</h2>" +
        paragraph("No public website can guarantee absolute security. Do not submit account numbers, tax identifiers, government identification, bank statements, tax returns, or other sensitive records through these forms.")
      ), "white")
  },
  {
    key: "terms",
    file: "terms.html",
    path: "/terms",
    title: "Terms",
    fullTitle: "Terms — Pegasus Lenders Group",
    description: "Website terms for Pegasus Lenders Group.",
    sitemap: true,
    body: heading("Website Use", "Terms of Use", "Effective November 2, 2026.", "", "Legal / Terms") +
      contentBand("Website terms", prose(
        "<h2>Informational website</h2>" +
        paragraph("This website provides general business information and a channel for requesting direct contact. It does not create a lender-borrower, broker-client, advisory, fiduciary, partnership, joint-venture, or investment relationship.") +
        "<h2>No commitment</h2>" +
        paragraph("Submitting information does not constitute a loan application, approval, commitment, term sheet, offer, acceptance, reservation, or agreement. Any relationship requires separate review and definitive documents.") +
        "<h2>Accuracy and availability</h2>" +
        paragraph("Information may change without notice. Pegasus does not warrant that the website will be uninterrupted, error-free, or appropriate for every purpose.") +
        "<h2>Professional advice</h2>" +
        paragraph("Users are responsible for obtaining independent legal, tax, financial, lending, securities, and other professional advice.") +
        "<h2>Acceptable use</h2>" +
        paragraph("Do not submit unlawful, misleading, confidential third-party, malicious, or sensitive personal information through the website.")
      ), "white")
  },
  {
    key: "disclosures",
    file: "disclosures.html",
    path: "/disclosures",
    title: "Disclosures",
    fullTitle: "Disclosures — Pegasus Lenders Group",
    description: "Important private credit, investment, licensing, and website disclosures for Pegasus Lenders Group.",
    sitemap: true,
    body: heading("Important Information", "Disclosures", "Effective November 2, 2026.", "", "Legal / Disclosures") +
      contentBand("Regulatory disclosures", prose(
        "<h2>Private credit</h2>" +
        paragraph("Pegasus Lenders Group LLC provides a relationship and information channel for individually reviewed business-purpose real estate capital scenarios. It does not promise that financing is available or that any party will review, accept, or fund a scenario.") +
        "<h2>Licensing and regulated activity</h2>" +
        paragraph("Pegasus Lenders Group is not presented on this website as a bank, depository institution, registered broker-dealer, investment adviser, crowdfunding portal, securities exchange, escrow, or mortgage loan originator. Activity requiring licensing or registration must be performed by the appropriate licensed or registered party.") +
        "<h2>Securities</h2>" +
        paragraph("Nothing on this website is an offer to sell or a solicitation to buy a security, investment interest, token, digital asset, or participation. Any future offering must be made only by its issuer through definitive documents and in compliance with applicable law.") +
        "<h2>No investment advice</h2>" +
        paragraph("Nothing on this website is investment, legal, tax, accounting, or financial advice. Investments and private loans involve risk, including loss of principal, illiquidity, collateral loss, construction risk, and delay.") +
        "<h2>Affiliated and separate platforms</h2>" +
        paragraph("Pegasus Capital Network is a membership networking service operated by Pegasus Lenders Group LLC. West Coast Capital Investment and California Residential Development Partners are separate platforms with distinct roles. References do not create a joint offering or guarantee participation.")
      ), "white")
  },
  {
    key: "thank-you",
    file: "thank-you.html",
    path: "/thank-you",
    title: "Thank You",
    fullTitle: "Thank You — Pegasus Lenders Group",
    description: "Your introduction was received by Pegasus Lenders Group.",
    robots: "noindex,nofollow",
    sitemap: false,
    body: heading("Introduction Received", "Thank you.", "Pegasus will review the information and respond when there is a credible basis for a direct conversation.") +
      contentBand("Next steps", prose(
        '<div class="callout-box"><h2>No commitment has been created.</h2><p>Your submission is a request for business contact only. Do not send sensitive documents unless a secure process is provided later.</p></div>' +
        '<div class="action-row">' +
          textLink("/", "Return home") +
          textLink("/businesses", "Explore our businesses") +
          textLink("https://pegasuscapitalnetwork.com/lenders?utm_source=pegasuslendersgroup&utm_medium=thank_you", "Explore Pegasus Capital Network", true) +
        "</div>"
      ), "white")
  },
  {
    key: "not-found",
    file: "404.html",
    path: "",
    title: "Page Not Found",
    fullTitle: "Page Not Found — Pegasus Lenders Group",
    description: "The requested page could not be found on Pegasus Lenders Group.",
    robots: "noindex,nofollow",
    sitemap: false,
    body: heading("404", "Page not found.", "The page you requested is unavailable or has moved.") +
      contentBand("Navigation", prose(
        paragraph("Use the links below to return to the corporate overview, review our business lines, or contact Pegasus Lenders Group.") +
        '<div class="action-row">' +
          textLink("/", "Return home") +
          textLink("/businesses", "Businesses") +
          textLink("/contact", "Contact") +
        "</div>"
      ), "white")
  }
];

for (const event of conferenceHubs) {
  pages.push({
    key: "event-" + event.slug,
    file: "events/" + event.slug + ".html",
    path: event.path,
    title: event.name,
    fullTitle: event.title + " | " + group.shortName,
    active: "press-and-media",
    description: event.description,
    sitemap: true,
    includeScript: true,
    extraSchemas: [{
      "@context": "https://schema.org",
      "@type": "Event",
      name: event.name,
      startDate: event.startDate,
      endDate: event.endDate,
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      location: {
        "@type": "Place",
        name: event.location,
        address: {
          "@type": "PostalAddress",
          addressLocality: event.addressLocality || "Hollywood",
          addressRegion: event.addressRegion || "FL",
          addressCountry: "US"
        }
      },
      organizer: { "@id": group.domain + "/#organization" }
    }],
    body: heading(event.eyebrow, event.name, event.lead, "", "Press & Media / " + event.name) +
      band("slate", `<div class="fact-bar">
        <div class="fact-cell"><strong>Conference Dates</strong><span>${escape(event.conferenceDates)}</span></div>
        <div class="fact-cell"><strong>Location</strong><span>${escape(event.location)}</span></div>
        <div class="fact-cell"><strong>On-Site Window</strong><span>${escape(event.onsiteDates)}</span></div>
        <div class="fact-cell"><strong>Direct Desk</strong><a class="inline-link" href="mailto:${escape(group.partnershipsEmail)}">${escape(group.partnershipsEmail)}</a></div>
      </div>`, { compact: true }) +
      band("white", `<div class="split-5-7">
        <div>
          <p class="eyebrow">Focus Areas</p>
          <ul class="plain-list">${event.focusPoints.map(item => "<li>" + escape(item) + "</li>").join("")}</ul>
          <div class="action-row">
            ${textLink(`${event.primaryToolUrl || "https://pegasuscapitalnetwork.com/infrastructure"}?utm_source=pegasuslendersgroup&utm_medium=${event.slug}`, event.primaryToolLabel || "Infrastructure Deal Monitor", true)}
            ${textLink(`https://pegasuscapitalnetwork.com/media-kit?utm_source=pegasuslendersgroup&utm_medium=${event.slug}`, "PCN Media & Partner Kit", true)}
            ${event.officialUrl ? textLink(event.officialUrl, "Official conference site", true) : ""}
            ${textLink("/press-and-media", "Executive bio & Press Room")}
          </div>
        </div>
        <div id="meeting-form">
          <p class="eyebrow">Request an On-Site Meeting</p>
          ${conferenceMeetingForm(event)}
        </div>
      </div>`)
  });
}

for (const article of editorialArticles) {
  pages.push({
    key: "insight-" + article.slug,
    file: "insights/" + article.slug + ".html",
    path: articlePath(article),
    article,
    title: article.title,
    active: "insights",
    description: article.summary,
    lastmod: article.date,
    sitemap: true,
    body: heading("Pegasus Perspectives", article.title, article.summary, "", "Insights / Perspective") +
      contentBand(article.category + " · " + article.dateLabel, prose(
        article.paragraphs.map(paragraph).join("") +
        '<div class="action-row">' + textLink("/insights", "Back to insights") + "</div>"
      ), "white")
  });
}

mkdirSync(new URL("insights/", root), { recursive: true });
mkdirSync(new URL("events/", root), { recursive: true });
for (const page of pages) writeFileSync(new URL(page.file, root), layout(page));

const sitemapPages = pages.filter(p => p.sitemap && p.path);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapPages.map(p =>
  "  <url><loc>" + group.domain + p.path + "</loc><lastmod>" + (p.lastmod || group.lastUpdated) + "</lastmod><changefreq>" +
  (p.path === "/" || p.path === "/insights" ? "weekly" : "monthly") + "</changefreq></url>"
).join("\n")}\n</urlset>\n`;
writeFileSync(new URL("sitemap.xml", root), sitemap);

const machineReadable = `# Pegasus Lenders Group LLC

> ${group.seoDescription}

## Corporate pages
${navigation.map(n => "- " + group.domain + n.path + " — " + n.label).join("\n")}
- ${group.domain}/leadership — Leadership

## Business lines
${businessLines.map(b => "- " + b.name + " — " + b.focus + " — " + (b.external ? b.destination : group.domain + b.destination)).join("\n")}
Pegasus Direct Lending is a developing initiative; it is not represented as an active investment offering.

## Ecosystem operating scale (Pegasus Capital Network)
- 2,900+ indexed companies across 47+ U.S. states and 179+ lending programs — https://pegasuscapitalnetwork.com/lenders
- Live Infrastructure Deal Monitor — https://pegasuscapitalnetwork.com/infrastructure
- Construction Inspections — https://pegasuscapitalnetwork.com/inspections
- Media & Partner Kit — https://pegasuscapitalnetwork.com/media-kit

## Press, speaking and conference hubs
- ${group.domain}/press-and-media — Executive bios (50-word and 150-word for Anatoliy Kanevsky), speaking topics, Pegasus News YouTube channel and media inquiries (${group.partnershipsEmail})
${conferenceHubs.map(e => "- " + group.domain + e.path + " — " + e.name + " (" + e.conferenceDates + ", " + e.location + "; " + e.onsiteDates + ")").join("\n")}

## Pegasus Perspectives
${editorialArticles.map(a => "- " + group.domain + articlePath(a) + " — " + a.title).join("\n")}

## Capital relationship desk and legal pages
- ${group.domain}/capital-providers — lenders and capital providers publish criteria (with optional Pegasus Capital Network directory profile setup)
- ${group.domain}/financing-scenarios — sponsors and borrowers submit defined scenarios ($2M+ direct desk triage and PCN self-serve routing)
- ${group.domain}/credit-criteria — screening factors
- ${group.domain}/how-it-works — direct human-led process
- ${group.domain}/development-experience — selected development experience, not a loan track record
- ${group.domain}/disclosures — legal and regulatory boundaries

The corporate website does not accept investments, loan commitments, sensitive documents or payments. No financing, matching, investment return or closing is guaranteed.
`;
writeFileSync(new URL("llms.txt", root), machineReadable);

// Block internal repository docs and generator tooling from public serving on Netlify and sites-host.
const internalBlocks = [
  "/CLAUDE.md /404.html 404!",
  "/claude.md /404.html 404!",
  "/README.md /404.html 404!",
  "/readme.md /404.html 404!",
  "/.gitignore /404.html 404!",
  "/tools /404.html 404!",
  "/tools/* /404.html 404!",
  "/assets/README.md /404.html 404!",
  "/public/images/README.md /404.html 404!"
].join("\n");

const routePaths = [
  ...sitemapPages.filter(p => p.path !== "/").map(p => p.path),
  "/thank-you"
];

// Netlify and sites-host normalize trailing slashes before matching.
const redirects = `https://pegasuslenders.netlify.app/* ${group.domain}/:splat 301!
https://main--pegasuslenders.netlify.app/* ${group.domain}/:splat 301!
/bio https://pegasuscng.com/go/bio/plg 200!
/links https://pegasuscng.com/go/bio/plg 200!
/cng-bio.css https://pegasuscng.com/cng-bio.css 200!
/go/* https://pegasuscng.com/go/:splat 200!
${internalBlocks}
/borrowers /financing-scenarios 301
/borrowers.html /financing-scenarios 301
/opportunity /financing-scenarios 301
/opportunity.html /financing-scenarios 301
/project /financing-scenarios 301
/project.html /financing-scenarios 301
/aapl2026 /aapl?utm_source=aapl&utm_medium=conference&utm_campaign=aapl_2026 302
/index.html / 301!
` + routePaths.map(path =>
  `${path}.html ${path} 301!\n${path} ${path}.html 200`
).join("\n") + "\n";
writeFileSync(new URL("_redirects", root), redirects);

process.stdout.write(`Generated ${pages.length} unified pages, sitemap (${sitemapPages.length} URLs), llms.txt, and _redirects.\n`);
