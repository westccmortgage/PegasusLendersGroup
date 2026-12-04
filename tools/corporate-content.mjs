// Public corporate content only. Private strategy, financial data and admin configuration do not belong here.
export const group = Object.freeze({
  name: "Pegasus Lenders Group LLC",
  shortName: "Pegasus Lenders Group",
  domain: "https://pegasuslendersgroup.com",
  email: "contact@pegasuslendersgroup.com",
  mark: "/assets/pegasus-corporate-mark-v1.png",
  overview: "A business group focused on real estate capital, business networks and the development of financial platforms.",
  lastUpdated: "2026-12-03"
});

export const businessLines = Object.freeze([
  {
    id: "capital-network",
    name: "Pegasus Capital Network",
    focus: "Business and capital connectivity",
    description: "A business discovery and professional network across capital, real estate, construction, technology, infrastructure and other industries.",
    destination: "https://pegasuscapitalnetwork.com/",
    label: "Visit the platform",
    external: true
  },
  {
    id: "direct-lending",
    name: "Pegasus Direct Lending",
    focus: "Private real estate credit",
    description: "A developing private real estate credit initiative focused on business-purpose financing and capital relationships.",
    destination: "/direct-lending",
    label: "Overview",
    external: false
  },
  {
    id: "private-network",
    name: "Pegasus Private Network",
    focus: "Real-world asset initiatives",
    description: "An educational initiative exploring real-world asset structures and future digital asset infrastructure.",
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

// Verified public destinations. An unpublished editorial item must not appear here.
export const mediaItems = Object.freeze([
  { type: "Video", title: "Introduction to Pegasus Capital Network", destination: "https://youtu.be/JOvxuvzWVqc" },
  { type: "Platform", title: "Pegasus Network Feed", destination: "https://pegasuscapitalnetwork.com/feed" },
  { type: "YouTube", title: "Pegasus Capital Network channel", destination: "https://www.youtube.com/@PegasusCapitalNetwork" }
]);

// Existing public routes remain part of the site. Their content, forms and legal text are not regenerated here.
export const legacyPaths = Object.freeze([
  "/capital-providers", "/financing-scenarios", "/credit-criteria", "/how-it-works",
  "/development-experience", "/aapl", "/privacy", "/terms", "/disclosures"
]);
