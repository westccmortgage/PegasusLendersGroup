// Public corporate content only. Private strategy, financial data and admin configuration do not belong here.
export const group = Object.freeze({
  name: "Pegasus Lenders Group LLC",
  shortName: "Pegasus Lenders Group",
  domain: "https://pegasuslendersgroup.com",
  email: "contact@pegasuslendersgroup.com",
  phone: "+15106866062",
  phoneLabel: "(510) 686-6062",
  mark: "/assets/pegasus-corporate-mark-v1.png",
  socialImage: "/assets/pegasus-corporate-watermark-v1.png",
  overview: "A business group focused on real estate capital, business networks and the development of financial platforms.",
  lastUpdated: "2026-12-08"
});

export const businessLines = Object.freeze([
  {
    id: "capital-network",
    name: "Pegasus Capital Network",
    focus: "Business and capital connectivity",
    description: "An operating business discovery and professional network across capital, real estate, construction, technology, infrastructure and other industries. The platform brings business profiles, market sectors and professional relationships into one place.",
    destination: "https://pegasuscapitalnetwork.com/",
    label: "Visit the platform",
    external: true
  },
  {
    id: "direct-lending",
    name: "Pegasus Direct Lending",
    focus: "Private real estate credit",
    description: "A developing private real estate credit initiative focused on business-purpose financing and capital relationships. Its current public overview connects visitors to the existing capital-relationship desk.",
    destination: "/direct-lending",
    label: "Overview",
    external: false
  },
  {
    id: "private-network",
    name: "Pegasus Private Network",
    focus: "Real-world asset initiatives",
    description: "An educational initiative exploring real-world asset structures and future digital asset infrastructure. Its public material explains concepts and potential structures rather than offering investments or trading.",
    destination: "https://pegasusprivatenetwork.com/",
    label: "Visit the platform",
    external: true
  }
]);

export const navigation = Object.freeze([
  { key: "about", path: "/about", label: "The Group" },
  { key: "businesses", path: "/businesses", label: "Businesses" },
  { key: "leadership", path: "/leadership", label: "Leadership" },
  { key: "insights", path: "/insights", label: "Insights" },
  { key: "partnerships", path: "/partnerships", label: "Partnerships" },
  { key: "contact", path: "/contact", label: "Contact" }
]);

// Corporate principles and partnership focus are public editorial content, not legal or financial commitments.
export const principles = Object.freeze([
  { title: "Long-term value", explanation: "Build businesses with a clear purpose and the capacity to create value over time." },
  { title: "Accountability", explanation: "Define the role, responsibilities and actual capabilities of each business." },
  { title: "Professional judgment", explanation: "Respect experience, independent thinking and informed decision-making." },
  { title: "Collaboration", explanation: "Develop relationships through substantive work and mutual respect." }
]);

export const partnershipAreas = Object.freeze([
  "Real estate finance and capital relationships",
  "Development, construction and real-asset expertise",
  "Business networks and strategic commercial relationships",
  "Technology, infrastructure and operational expertise"
]);

// Editorial content is maintained separately from site navigation and business records.
// Add articles here only after factual and editorial review; production publication requires approval.
export const editorialArticles = Object.freeze([
  {
    slug: "building-for-the-long-term",
    title: "Building for the long term",
    summary: "Why clear responsibilities, sound judgment and durable relationships matter when building an institution.",
    date: "2026-12-04",
    dateLabel: "December 4, 2026",
    category: "Corporate perspective",
    paragraphs: [
      "Building an enduring business begins with a clear understanding of what it is meant to do. Growth is important, but growth alone does not make an organization durable. The value of a business is ultimately defined by the work it performs, the relationships it earns and the responsibilities it can fulfill.",
      "Pegasus brings together a developing group of business lines at the intersection of real estate capital, professional networks and financial platforms. Each business should earn its place through a distinct purpose. A shared corporate direction is valuable only when it strengthens, rather than obscures, the work of its individual businesses.",
      "Capital and real assets demand discipline. Decisions affect people, projects and long-term relationships. Experience across different market cycles reminds us to evaluate opportunities, understand risks and distinguish conviction from certainty. Sound judgment is as important as ambition.",
      "Technology has an important role in this process. It can make information easier to discover, support communication and improve the continuity of business operations. But it should strengthen professional judgment, not replace responsibility or the human relationships on which real businesses depend.",
      "We are interested in working with professionals who bring independent thinking, practical expertise and the willingness to build. A meaningful partnership begins with understanding what each participant can contribute, defining responsibilities clearly and agreeing on transparent terms.",
      "Our intention is to build an organization that can grow beyond any single project or individual. The foundation is not a claim about scale or an expectation of financial results. It is a commitment to build deliberately, learn from experience and create lasting value."
    ]
  }
]);

// Verified public destinations. An unpublished editorial item must not appear here.
export const mediaItems = Object.freeze([
  { type: "Video", title: "Introduction to Pegasus Capital Network", destination: "https://youtu.be/JOvxuvzWVqc" },
  { type: "Directory", title: "U.S. Lender Directory & 2025 HMDA Rankings", destination: "https://pegasuscapitalnetwork.com/lenders?utm_source=pegasuslendersgroup&utm_medium=crosslink" },
  { type: "Tools", title: "Real Estate Loan Calculators (DSCR, Fix & Flip, Bridge, Construction)", destination: "https://pegasuscapitalnetwork.com/calculators?utm_source=pegasuslendersgroup&utm_medium=crosslink" },
  { type: "Platform", title: "Submit a Financing Scenario", destination: "https://pegasuscapitalnetwork.com/scenario-intake.html?utm_source=pegasuslendersgroup&utm_medium=crosslink" },
  { type: "Platform", title: "Pegasus Network Feed", destination: "https://pegasuscapitalnetwork.com/feed" },
  { type: "YouTube", title: "Pegasus Capital Network channel", destination: "https://www.youtube.com/@PegasusCapitalNetwork" }
]);

// Existing public routes remain part of the site. Their content, forms and legal text are not regenerated here.
export const legacyPaths = Object.freeze([
  "/capital-providers", "/financing-scenarios", "/credit-criteria", "/how-it-works",
  "/development-experience", "/aapl", "/privacy", "/terms", "/disclosures"
]);

// Shared identity only: business relationships are not identity-equivalent sameAs URLs.
export const organizationSchema = Object.freeze({
  "@context": "https://schema.org", "@type": "Organization",
  "@id": group.domain + "/#organization", name: group.name,
  url: group.domain + "/", logo: group.domain + group.mark,
  email: group.email, description: group.overview
});
