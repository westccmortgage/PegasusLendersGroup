import { writeFileSync, mkdirSync } from "node:fs";
import { group, businessLines, navigation, mediaItems, legacyPaths, principles, partnershipAreas, editorialArticles, organizationSchema } from "./corporate-content.mjs";

const root = new URL("../", import.meta.url);
const escape = value => String(value).replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);
const externalAttrs = ' target="_blank" rel="noopener noreferrer"';
const arrow = external => '<svg class="arrow" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="' +
  (external ? "M4 12L12 4M6 4h6v6" : "M3 8h10M9 4l4 4-4 4") + '"/></svg>';
const textLink = (destination, label, external = false) =>
  '<a class="text-link" href="' + escape(destination) + '"' + (external ? externalAttrs : "") +
  '>' + escape(label) + " " + arrow(external) + "</a>";

function navLinks(active) {
  return navigation.map(item => '<a href="' + item.path + '"' +
    (item.key === active ? ' aria-current="page"' : "") + ">" + escape(item.label) + "</a>").join("\n      ");
}

function header(active) {
  return `<header>
    <div class="wrap header-inner">
      <a class="brand" href="/" aria-label="Pegasus Lenders Group home">
        <img src="${group.mark}" alt="" width="38" height="33">
        <span class="brand-text"><span class="brand-name">Pegasus</span><span class="brand-sub">Lenders Group LLC</span></span>
      </a>
      <nav class="primary" aria-label="Corporate navigation">${navLinks(active)}</nav>
      <a class="network-link" href="https://pegasuscapitalnetwork.com/"${externalAttrs}>Capital Network ${arrow(true)}</a>
      <details class="mobile-nav">
        <summary>Menu</summary>
        <nav class="mobile-links" aria-label="Mobile corporate navigation">${navLinks(active)}<a href="https://pegasuscapitalnetwork.com/"${externalAttrs}>Capital Network ${arrow(true)}</a></nav>
      </details>
    </div>
  </header>`;
}

function footer() {
  return `<footer class="footer">
    <div class="wrap footer-inner">
      <span class="footer-name">© ${new Date().getFullYear()} ${escape(group.name)} &nbsp;·&nbsp; <a href="tel:${group.phone}" style="color:inherit;font-weight:600">${group.phoneLabel}</a></span>
      <nav class="footer-nav" aria-label="Legal and corporate links">
        <a href="https://pegasuscapitalnetwork.com/lenders?utm_source=pegasuslendersgroup&amp;utm_medium=crosslink"${externalAttrs}>Lender Directory</a>
        <a href="https://pegasuscapitalnetwork.com/calculators?utm_source=pegasuslendersgroup&amp;utm_medium=crosslink"${externalAttrs}>Loan Calculators</a>
        <a href="https://pegasuscapitalnetwork.com/scenario-intake.html?utm_source=pegasuslendersgroup&amp;utm_medium=crosslink"${externalAttrs}>Match a Deal</a>
        <a href="https://pegasuscapitalnetwork.com/chatgpt-for-business.html?source=pegasuslendersgroup.com">ChatGPT by OpenAI</a>
        <a href="/contact">Contact</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/disclosures">Disclosures</a>
      </nav>
    </div>
  </footer>`;
}

function layout(page) {
  const title = page.key === "home" ? group.name : page.title + " | " + group.shortName;
  const canonical = group.domain + page.path;
  const schemas = [organizationSchema];
  if (page.article) schemas.push({
    "@context": "https://schema.org", "@type": "Article",
    "@id": canonical + "#article", headline: page.title,
    description: page.description, datePublished: page.article.date,
    mainEntityOfPage: canonical,
    publisher: { "@id": group.domain + "/#organization" }
  }, {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: group.domain + "/" },
      { "@type": "ListItem", position: 2, name: "Insights", item: group.domain + "/insights" },
      { "@type": "ListItem", position: 3, name: page.title, item: canonical }
    ]
  });
  const robots = ["deploy-preview", "branch-deploy"].includes(process.env.CONTEXT) ? "noindex,nofollow" : "index,follow";
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(title)}</title>
  <meta name="description" content="${escape(page.description)}">
  <meta name="robots" content="${robots}">
  <link rel="canonical" href="${canonical}">
  <link rel="sitemap" type="application/xml" href="${group.domain}/sitemap.xml">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${escape(group.shortName)}">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(page.description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${group.domain}${group.socialImage}">
  <meta property="og:image:alt" content="Pegasus Lenders Group emblem">
  <meta name="twitter:image" content="${group.domain}${group.socialImage}">
  <meta name="twitter:image:alt" content="Pegasus Lenders Group emblem">
  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="${escape(title)}">
  <meta name="twitter:description" content="${escape(page.description)}">
  <link rel="icon" href="${group.mark}" type="image/png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400..800&amp;display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/corporate.css?v=8">
  <script type="application/ld+json">${JSON.stringify(schemas).replace(/</g,"\\u003c")}</script>
</head>
<body class="${page.key === "home" ? "corporate-home" : "corporate-inner"}">
  <a class="skip" href="#main">Skip to content</a>
  ${header(page.active || page.key)}
  <main id="main" tabindex="-1">
    <section class="page${page.key === "home" ? " home" : ""}" aria-labelledby="page-title">
      <div class="wrap">${page.body}</div>
    </section>
  </main>
  ${footer()}
</body>
</html>
`;
}

function heading(label, title, lead) {
  return `<div class="inner-head">
    <p class="eyebrow">${escape(label)}</p>
    <h1 id="page-title">${escape(title)}</h1>
    <p class="lead">${escape(lead)}</p>
  </div>`;
}

function contentGrid(label, content, extraClass = "") {
  return `<div class="content-grid${extraClass ? " " + extraClass : ""}"><p class="side-label">${escape(label)}</p><div>${content}</div></div>`;
}
const prose = inner => '<div class="prose">' + inner + "</div>";
const paragraph = content => "<p>" + escape(content) + "</p>";

const homeRows = businessLines.map(b => `<li><a href="${escape(b.destination)}"${b.external ? externalAttrs : ""}>
      <span class="business-name">${escape(b.name)}</span>
      <span class="business-type">${escape(b.focus)}</span>${arrow(b.external)}
    </a></li>`).join("\n      ");

const businessDetails = businessLines.map(b => `<article class="business-detail">
      <h2>${escape(b.name)}</h2><p>${escape(b.description)}</p>${textLink(b.destination, b.label, b.external)}
    </article>`).join("\n");

const articlePath = article => "/insights/" + article.slug;
const editorialRows = editorialArticles.map(article => `<li><a href="${escape(articlePath(article))}">
      <span class="news-type">Perspective</span><span class="news-title">${escape(article.title)}</span>${arrow(false)}
    </a></li>`);
const mediaRows = mediaItems.map(m => `<li><a href="${escape(m.destination)}"${externalAttrs}>
      <span class="news-type">${escape(m.type)}</span><span class="news-title">${escape(m.title)}</span>${arrow(true)}
    </a></li>`);
const newsIndex = `<ul class="news-index">${[...editorialRows, ...mediaRows].join("")}</ul>`;
const principleList = '<ul class="plain-list">' + principles.map(p => `<li><h3>${escape(p.title)}</h3><p style="font-weight:400;color:var(--body);font-size:15px;line-height:1.65">${escape(p.explanation)}</p></li>`).join("") + "</ul>";
const partnerList = '<ul class="plain-list">' + partnershipAreas.map(area => "<li>" + escape(area) + "</li>").join("") + "</ul>";

const pages = [
  {
    key: "home", file: "index.html", path: "/", title: group.shortName, description: group.overview,
    body: `<div class="hero">
      <p class="eyebrow">Corporate overview</p>
      <h1 id="page-title">${escape(group.shortName)}</h1>
      <p class="lead">${escape(group.overview)}</p>
    </div>
    <div class="group-list">
      <div class="group-intro"><h2>Our businesses</h2><p>A shared long-term direction. Distinct business lines.</p>${textLink("/about", "About the group")}</div>
      <div><ul class="business-rows">${homeRows}</ul><div class="all-businesses">${textLink("/businesses", "View our businesses")}</div></div>
    </div>`
  },
  {
    key: "about", file: "about.html", path: "/about", title: "The Group",
    description: "The corporate overview, purpose and principles of Pegasus Lenders Group LLC.",
    body: heading(group.name, "The Group", "A shared long-term direction. Distinct operating businesses.") +
      contentGrid("Our approach", prose(
        paragraph("Pegasus Lenders Group is the corporate center of a developing ecosystem of business networks, real estate capital and financial platforms. Our purpose is to build enduring businesses through professional expertise, disciplined decision-making and meaningful commercial relationships.") +
        '<h2>How we are organized</h2>' +
        paragraph("Each business line has a defined role and public destination. The group provides a common direction while respecting the distinct functions, actual capabilities and responsibilities of its operating platforms.") +
        '<h2>Our principles</h2>' + principleList +
        '<p style="margin-top:22px">' + textLink("/businesses", "Explore our businesses") + "</p>"
      ))
  },
  {
    key: "businesses", file: "businesses.html", path: "/businesses", title: "Businesses",
    description: "Explore the Pegasus business lines, their focus and official platforms.",
    body: heading("Our operations", "Businesses", "Each initiative has its own focus, while contributing to the broader Pegasus vision.") +
      contentGrid("Business lines", businessDetails)
  },
  {
    key: "direct-lending", file: "direct-lending.html", path: "/direct-lending", title: "Pegasus Direct Lending", active: "businesses",
    description: "An overview of Pegasus Direct Lending, a developing private real estate credit initiative.",
    body: heading("Businesses / Private real estate credit", "Pegasus Direct Lending", "A developing private real estate credit business.") +
      contentGrid("Business overview", prose(
        paragraph("The initiative is being developed around real estate finance, development experience and long-term capital relationships.") +
        paragraph("Current business-purpose financing inquiries and lender criteria are handled through the existing Pegasus capital-relationship desk.") +
        "<p>" + textLink("/financing-scenarios", "Financing inquiries") + "</p>" +
        "<p>" + textLink("/capital-providers", "Capital provider inquiries") + "</p>" +
        '<p class="detail-note">No investment offering or loan commitment is made through this page.</p>'
      ))
  },
  {
    key: "leadership", file: "leadership.html", path: "/leadership", title: "Leadership",
    description: "Leadership and founding experience at Pegasus Lenders Group LLC.",
    body: heading("Leadership", "Leadership", "The ambition to create an institution that extends beyond any individual project.") +
      contentGrid("Founder", prose(
        '<div class="profile-head"><strong>Anatoliy Kanevsky</strong><span>Founder, Pegasus Lenders Group LLC</span></div>' +
        paragraph("Anatoliy Kanevsky brings more than two decades of experience across mortgage finance and real estate development. His professional perspective is informed by practical work, changing market cycles and the responsibilities that come with building real businesses.") +
        '<h2>Founder’s perspective</h2>' +
        paragraph("Pegasus is being developed from a conviction that enduring businesses are built through sound judgment, integrity and genuine professional relationships. Its long-term direction is to bring together people who contribute their expertise, independent thinking and willingness to take responsibility.") +
        paragraph("The aim is to build a structure that can create lasting value beyond any single transaction, project or individual.")
      ))
  },
  {
    key: "insights", file: "insights.html", path: "/insights", title: "Insights",
    description: "Public perspectives, videos and network publications from Pegasus.",
    body: heading("Pegasus Perspectives", "Insights", "Perspectives on capital, business, technology and the real economy.") +
      contentGrid("Media and publications", newsIndex)
  },
  {
    key: "partnerships", file: "partnerships.html", path: "/partnerships", title: "Partnerships",
    description: "Strategic and professional collaboration with Pegasus Lenders Group.",
    body: heading("Working with Pegasus", "Partnerships", "For professionals who want to build lasting business relationships.") +
      contentGrid("Collaboration", prose(
        paragraph("We welcome experienced professionals and organizations that want to contribute to the development of long-term businesses. We value knowledge, independent thinking, existing professional relationships and the ability to execute.") +
        '<h2>Areas of collaboration</h2>' + partnerList +
        '<p style="margin-top:22px">' + escape("Every relationship begins with a substantive discussion about the opportunity, the contribution of each party and the responsibilities involved. Any commercial arrangements are subject to appropriate written agreements and applicable requirements.") + "</p>" +
        textLink("/contact", "Contact the group")
      ))
  },
  {
    key: "contact", file: "contact.html", path: "/contact", title: "Contact",
    description: "Corporate and strategic partnership inquiries for Pegasus Lenders Group LLC.",
    body: heading(group.name, "Contact", "Corporate and strategic partnership inquiries.") +
      contentGrid("Corporate inquiries", prose('<p><a class="contact-email" href="mailto:' + escape(group.email) + '">' + escape(group.email) + '</a></p><p><a class="contact-email" href="tel:' + group.phone + '">' + group.phoneLabel + "</a></p>"))
  }
];

for (const article of editorialArticles) {
  pages.push({
    key: "insight-" + article.slug,
    file: "insights/" + article.slug + ".html",
    path: articlePath(article), article,
    title: article.title, active: "insights", description: article.summary, lastmod: article.date,
    body: heading("Pegasus Perspectives", article.title, article.summary) +
      contentGrid(article.category + " · " + article.dateLabel, prose(
        article.paragraphs.map(paragraph).join("") +
        '<p style="margin-top:24px">' + textLink("/insights", "Back to insights") + "</p>"
      ))
  });
}
mkdirSync(new URL("insights/", root), { recursive: true });
for (const page of pages) writeFileSync(new URL(page.file, root), layout(page));

const paths = [
  ...pages.map(p => ({ path: p.path, lastmod: p.lastmod || group.lastUpdated })),
  ...legacyPaths.map(path => ({ path, lastmod: "2026-12-05" }))
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map(p =>
  "  <url><loc>" + group.domain + p.path + "</loc><lastmod>" + p.lastmod + "</lastmod><changefreq>" +
  (p.path === "/" || p.path === "/insights" ? "weekly" : "monthly") + "</changefreq></url>"
).join("\n")}\n</urlset>\n`;
writeFileSync(new URL("sitemap.xml", root), sitemap);

const machineReadable = `# Pegasus Lenders Group LLC

> ${group.overview}

## Corporate pages
${navigation.map(n => "- " + group.domain + n.path + " — " + n.label).join("\n")}

## Business lines
${businessLines.map(b => "- " + b.name + " — " + b.focus + " — " + (b.external ? b.destination : group.domain + b.destination)).join("\n")}
Pegasus Direct Lending is a developing initiative; it is not represented as an active investment offering.

## Pegasus Perspectives
${editorialArticles.map(a => "- " + group.domain + articlePath(a) + " — " + a.title).join("\n")}

## Existing capital relationships
- ${group.domain}/capital-providers — lenders and capital providers publish criteria
- ${group.domain}/financing-scenarios — sponsors and borrowers submit defined scenarios
- ${group.domain}/credit-criteria — screening factors
- ${group.domain}/how-it-works — direct human-led process
- ${group.domain}/development-experience — selected development experience, not a loan track record
- ${group.domain}/disclosures — legal and regulatory boundaries

The corporate website does not accept investments, loan commitments, sensitive documents or payments. No financing, matching, investment return or closing is guaranteed.
`;
writeFileSync(new URL("llms.txt", root), machineReadable);
console.log("Generated " + pages.length + " corporate pages, sitemap and llms.txt.");

// Netlify normalizes trailing slashes before matching. Rewrite canonical routes
// to their static file, rather than adding a slash-removal redirect loop.
const redirects = `https://pegasuslenders.netlify.app/* ${group.domain}/:splat 301!
https://main--pegasuslenders.netlify.app/* ${group.domain}/:splat 301!
/opportunity /financing-scenarios 301
/opportunity.html /financing-scenarios 301
/project /financing-scenarios 301
/project.html /financing-scenarios 301
/aapl2026 /aapl?utm_source=aapl&utm_medium=conference&utm_campaign=aapl_2026 302
/index.html / 301!
` + [...paths.filter(p => p.path !== "/").map(p => p.path), "/thank-you"].map(path =>
  `${path}.html ${path} 301!\n${path} ${path}.html 200`
).join("\n") + "\n";
writeFileSync(new URL("_redirects", root), redirects);
