// Public corporate content only. Private strategy, financial data and admin configuration do not belong here.
export const group = Object.freeze({
  name: "Pegasus Lenders Group LLC",
  shortName: "Pegasus Lenders Group",
  domain: "https://pegasuslendersgroup.com",
  email: "contact@pegasuslendersgroup.com",
  partnershipsEmail: "partnerships@pegasuslendersgroup.com",
  phone: "+15106866062",
  phoneFormatted: "+1-510-686-6062",
  phoneLabel: "(510) 686-6062",
  mark: "/assets/pegasus-corporate-mark-v1.png",
  socialImage: "/assets/pegasus-corporate-watermark-v1.png",
  cssVersion: "13",
  scriptVersion: "20261212",
  overview: "A business group focused on real estate capital, business networks and the development of financial platforms.",
  seoTitle: "Pegasus Lenders Group LLC | Corporate & Real Estate Capital",
  seoDescription: "Pegasus Lenders Group is the corporate center of Pegasus Capital Network, developing Pegasus Direct Lending and educational Pegasus Private Network.",
  lastUpdated: "2026-12-26"
});

export const privateInvestors = Object.freeze({
  destination: "https://pegasusdirectlending.com/investors",
  title: "Private Investors",
  intro: "Interested in lending against California real estate? See how Pegasus Direct Lending approaches a loan review.",
  topics: [
    "How the property is valued and what secures the loan",
    "How the borrower plans to repay and what could delay repayment",
    "What to ask about timing, liquidity and the risk of loss"
  ],
  action: "Explore Private Lending"
});

export const founderProfile = Object.freeze({
  id: group.domain + "/leadership#anatoliy-kanevsky",
  name: "Anatoliy Kanevsky",
  jobTitle: "Founder",
  roleLabel: "Founder, Pegasus Lenders Group LLC",
  linkedin: "https://www.linkedin.com/in/anatoliy-kanevsky-0697442b5/",
  youtube: "https://www.youtube.com/@PegasusCapitalNetwork",
  companyLinkedin: "https://www.linkedin.com/company/pegasus-capital-network/",
  bio50: "Anatoliy Kanevsky is the Founder of Pegasus Lenders Group LLC, the corporate umbrella behind Pegasus Capital Network and Pegasus Direct Lending. With over two decades in mortgage finance, private real estate credit, and Los Angeles residential development, he focuses on disciplined underwriting, construction execution, and real-asset capital infrastructure.",
  bio150: "Anatoliy Kanevsky is the Founder of Pegasus Lenders Group LLC, a business group developing platforms and direct capital relationships across real estate finance, construction execution, and digital infrastructure. He brings more than two decades of hands-on experience spanning mortgage finance, private credit structuring, and ground-up residential development in Los Angeles through California Residential Development Partners. Under the Pegasus umbrella, Anatoliy leads Pegasus Capital Network—an open industry platform indexing more than 2,900 companies across 47+ U.S. states with lending programs, construction inspections, and a live Infrastructure Deal Monitor—alongside the developing Pegasus Direct Lending initiative and the Pegasus Private Network educational platform. He also hosts Pegasus News on YouTube, interviewing institutional lenders, developers, and infrastructure operators across North America. Anatoliy speaks regularly on private real estate credit cycles, construction draw controls, and financing AI and data-center infrastructure, emphasizing practical execution, transparent capital relationships, and institutional discipline over hype."
});

export const businessLines = Object.freeze([
  {
    id: "capital-network",
    name: "Pegasus Capital Network",
    focus: "Business and capital connectivity",
    description: "An operating business discovery and professional network across capital, real estate, construction, technology, infrastructure and other industries. The platform brings business profiles, lender rankings, deal monitoring, construction inspections and professional relationships into one place.",
    destination: "https://pegasuscapitalnetwork.com/",
    label: "Visit the platform",
    external: true
  },
  {
    id: "direct-lending",
    name: "Pegasus Direct Lending",
    focus: "Private real estate credit",
    description: "A developing private real estate credit initiative focused on business-purpose financing and institutional capital relationships. Its current public overview connects visitors to the existing capital-relationship desk and dual-track Pegasus routing.",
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

export const ecosystemMetrics = Object.freeze([
  {
    value: "2,900+",
    label: "Indexed Companies",
    destination: "https://pegasuscapitalnetwork.com/lenders?utm_source=pegasuslendersgroup&utm_medium=ecosystem"
  },
  {
    value: "47+",
    label: "U.S. States",
    destination: "https://pegasuscapitalnetwork.com/lenders?utm_source=pegasuslendersgroup&utm_medium=ecosystem"
  },
  {
    value: "179+",
    label: "Lending Programs",
    destination: "https://pegasuscapitalnetwork.com/lenders?utm_source=pegasuslendersgroup&utm_medium=ecosystem"
  },
  {
    value: "Live",
    label: "Infrastructure Deal Monitor",
    destination: "https://pegasuscapitalnetwork.com/infrastructure?utm_source=pegasuslendersgroup&utm_medium=ecosystem"
  },
  {
    value: "Active",
    label: "Construction Inspections",
    destination: "https://pegasuscapitalnetwork.com/inspections?utm_source=pegasuslendersgroup&utm_medium=ecosystem"
  }
]);

export const ecosystemLinks = Object.freeze([
  { label: "Lender Directory", destination: "https://pegasuscapitalnetwork.com/lenders?utm_source=pegasuslendersgroup&utm_medium=ecosystem" },
  { label: "Infrastructure Deal Monitor", destination: "https://pegasuscapitalnetwork.com/infrastructure?utm_source=pegasuslendersgroup&utm_medium=ecosystem" },
  { label: "Construction Inspections", destination: "https://pegasuscapitalnetwork.com/inspections?utm_source=pegasuslendersgroup&utm_medium=ecosystem" },
  { label: "Media & Partner Kit", destination: "https://pegasuscapitalnetwork.com/media-kit?utm_source=pegasuslendersgroup&utm_medium=ecosystem" }
]);

export const navigation = Object.freeze([
  { key: "about", path: "/about", label: "The Group" },
  { key: "businesses", path: "/businesses", label: "Businesses" },
  { key: "insights", path: "/insights", label: "Insights" },
  { key: "press-and-media", path: "/press-and-media", label: "Press & Media" },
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

export const speakingTopics = Object.freeze([
  {
    title: "Private Real Estate Credit",
    description: "Evaluating business-purpose bridge, construction, acquisition, and transitional capital structures across shifting rate environments, lender buy boxes, and liquidity cycles."
  },
  {
    title: "Construction Execution & Draw Controls",
    description: "Connecting credit underwriting with jobsite reality through scope verification, budget discipline, milestone draw governance, and independent field inspections."
  },
  {
    title: "AI & Data-Center Infrastructure Financing",
    description: "Structuring capital stacks for power-constrained land, utility interconnection timelines, transformer procurement, and next-generation digital infrastructure builds."
  }
]);

export const conferenceHubs = Object.freeze([
  {
    slug: "metro-connect-2027",
    path: "/events/metro-connect-2027",
    name: "Metro Connect USA 2027",
    eyebrow: "Conference Hub · February 7–10, 2027 · Hollywood, FL / Miami",
    title: "Metro Connect USA 2027 — Meetings & Infrastructure Desk",
    lead: "Anatoliy Kanevsky will be on-site in Hollywood, FL / Miami February 6–9, 2027 for executive meetings, digital infrastructure capital discussions, and on-site Pegasus News interviews.",
    description: "Meet Pegasus Lenders Group and Pegasus Capital Network at Metro Connect USA 2027 (Feb 7–10, 2027, Hollywood, FL / Miami; Anatoliy Kanevsky on-site Feb 6–9, 2027).",
    conferenceDates: "February 7–10, 2027",
    onsiteDates: "February 6–9, 2027 (Anatoliy Kanevsky on-site)",
    location: "Hollywood, FL / Miami",
    addressLocality: "Hollywood",
    addressRegion: "FL",
    startDate: "2027-02-07",
    endDate: "2027-02-10",
    primaryToolUrl: "https://pegasuscapitalnetwork.com/infrastructure",
    primaryToolLabel: "Infrastructure Deal Monitor",
    inquiryLabel: "Conference Meeting — Metro Connect USA 2027",
    focusPoints: [
      "Data-center, power, fiber and land infrastructure capital relationships ($2M+ structured scenarios)",
      "Private credit fund, lender and family-office buy-box alignment",
      "Infrastructure Deal Monitor listings and institutional visibility on Pegasus Capital Network",
      "Short-form executive interviews for the Pegasus News YouTube channel"
    ],
    meetingWindows: [
      "Saturday, Feb 6, 2027 (Pre-Conference)",
      "Sunday, Feb 7, 2027",
      "Monday, Feb 8, 2027",
      "Tuesday, Feb 9, 2027",
      "Pre-Event / Post-Event Call"
    ]
  },
  {
    slug: "bpcon-2027",
    path: "/events/bpcon-2027",
    name: "BPCON2027 (BiggerPockets)",
    eyebrow: "Conference Hub · October 17–19, 2027 · Gaylord Rockies Resort · Denver, CO",
    title: "BPCON2027 — Real Estate Investor & Capital Desk",
    lead: "Connect with Pegasus Lenders Group and Pegasus Capital Network around BPCON2027 in Denver, Colorado — bringing real estate investors, private lenders, mortgage brokers, builders, and capital partners into one open network.",
    description: "Meet Pegasus Lenders Group and Pegasus Capital Network around BPCON2027 (October 17–19, 2027, Gaylord Rockies Resort, Denver, CO) for real estate capital discussions, lender directory onboarding, and Pegasus News interviews.",
    conferenceDates: "October 17–19, 2027",
    onsiteDates: "October 17–19, 2027 (Denver, CO)",
    location: "Gaylord Rockies Resort · Denver, CO",
    addressLocality: "Denver",
    addressRegion: "CO",
    startDate: "2027-10-17",
    endDate: "2027-10-19",
    officialUrl: "https://www.biggerpockets.com/conferences/bpcon-2027",
    primaryToolUrl: "https://pegasuscapitalnetwork.com/lenders",
    primaryToolLabel: "U.S. Lender Directory & Calculators",
    inquiryLabel: "Conference Meeting — BPCON2027",
    focusPoints: [
      "DSCR, bridge, fix-and-flip, ground-up construction and commercial financing scenarios",
      "Lender, broker, builder and real estate investor onboarding onto Pegasus Capital Network",
      "Independent construction draw inspections and live deal-room visibility across 47+ U.S. states",
      "Executive and investor interviews for the Pegasus News YouTube channel"
    ],
    meetingWindows: [
      "Sunday, Oct 17, 2027",
      "Monday, Oct 18, 2027",
      "Tuesday, Oct 19, 2027",
      "Pre-Event / Post-Event Call"
    ]
  }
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
  { type: "Infrastructure", title: "Live Infrastructure Deal Monitor", destination: "https://pegasuscapitalnetwork.com/infrastructure?utm_source=pegasuslendersgroup&utm_medium=crosslink" },
  { type: "Inspections", title: "Construction Inspections & Draw Verification", destination: "https://pegasuscapitalnetwork.com/inspections?utm_source=pegasuslendersgroup&utm_medium=crosslink" },
  { type: "Tools", title: "Real Estate Loan Calculators (DSCR, Fix & Flip, Bridge, Construction)", destination: "https://pegasuscapitalnetwork.com/calculators?utm_source=pegasuslendersgroup&utm_medium=crosslink" },
  { type: "Platform", title: "Submit a Financing Scenario", destination: "https://pegasuscapitalnetwork.com/scenario-intake.html?utm_source=pegasuslendersgroup&utm_medium=crosslink" },
  { type: "Platform", title: "Pegasus Network Feed", destination: "https://pegasuscapitalnetwork.com/feed" },
  { type: "YouTube", title: "Pegasus News & Pegasus Capital Network YouTube channel", destination: "https://www.youtube.com/@PegasusCapitalNetwork" }
]);

// Desk, archive and legal routes unified under the corporate design system.
export const legacyPaths = Object.freeze([
  "/capital-providers", "/financing-scenarios", "/credit-criteria", "/how-it-works",
  "/development-experience", "/aapl", "/privacy", "/terms", "/disclosures"
]);

export const founderSchema = Object.freeze({
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": founderProfile.id,
  name: founderProfile.name,
  jobTitle: founderProfile.jobTitle,
  url: group.domain + "/leadership",
  worksFor: { "@id": group.domain + "/#organization" },
  sameAs: [founderProfile.linkedin]
});

export const organizationSchema = Object.freeze({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": group.domain + "/#organization",
  name: group.name,
  url: group.domain + "/",
  logo: group.domain + group.mark,
  email: group.email,
  telephone: group.phoneFormatted,
  description: group.seoDescription,
  founder: {
    "@type": "Person",
    "@id": founderProfile.id,
    name: founderProfile.name,
    jobTitle: founderProfile.jobTitle,
    url: group.domain + "/leadership",
    sameAs: [founderProfile.linkedin]
  },
  brand: [
    {
      "@type": "Brand",
      "name": "Pegasus Capital Network",
      "url": "https://pegasuscapitalnetwork.com/",
      "description": "Operating business discovery and professional network.",
      "sameAs": [
        "https://www.linkedin.com/company/pegasus-capital-network/",
        "https://www.youtube.com/@PegasusCapitalNetwork",
        "https://www.instagram.com/pegasuscapitalnetwork/"
      ]
    },
    {
      "@type": "Brand",
      "name": "Pegasus Direct Lending",
      "url": "https://pegasusdirectlending.com/",
      "description": "Developing private real estate credit initiative; not a current offering."
    },
    {
      "@type": "Brand",
      "name": "Pegasus Private Network",
      "url": "https://pegasusprivatenetwork.com/",
      "description": "Educational real-world asset initiative; no live securities offering or trading."
    }
  ]
});
