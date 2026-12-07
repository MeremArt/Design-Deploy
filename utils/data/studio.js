// Studio offer: services, process, awards, photography.
// Prices are "from" prices in CAD; adjust after checking local competitors.

export const services = [
  {
    id: "wedding-story",
    name: "Wedding Story",
    tag: "Photo + Web",
    price: "From $3,500",
    recurring: "then $99 / year hosting",
    summary: "Your wedding gets its own website, not a download link. Full-day coverage, a private gallery your guests can actually find, and your story in one place.",
    includes: ["Full-day photography", "Couple's website & gallery", "1 year hosting included"],
    featured: true,
  },
  {
    id: "event-recap",
    name: "Event Recap",
    tag: "Photo + Web",
    price: "From $1,200",
    summary: "Your event doesn't end when the lights go off. Coverage plus a recap page attendees and sponsors actually share, delivered in 72 hours.",
    includes: ["Event photography", "Recap page", "Fast 72h delivery"],
  },
  {
    id: "brand-launch",
    name: "Brand Launch",
    tag: "Brand + Photo + Web",
    price: "From $4,500",
    summary: "Launch looking like you've been around for years. Identity, photos and website made together, so everything matches from day one.",
    includes: ["Brand starter kit", "Brand photography", "Website + 3 months care"],
  },
  {
    id: "startup-build",
    name: "Startup Build",
    tag: "Product + Cloud",
    price: "From $5,000",
    summary: "Ship your MVP without the cloud bill surprise. Built and deployed on AWS by a certified architect, ready to grow when you do.",
    includes: ["Web app or MVP", "AWS architecture & deploy", "Cost-aware setup"],
  },
  {
    id: "care-plan",
    name: "Care Plan",
    tag: "Ongoing",
    price: "From $99 / mo",
    summary: "Your site, always up and never your problem. Hosting, updates, backups and small changes handled every month.",
    includes: ["Managed hosting", "Updates & backups", "Monthly report"],
  },
];

export const process = [
  { step: "01", title: "Shoot", text: "Photography that captures the people, product, or moment." },
  { step: "02", title: "Build", text: "A website or product designed around those images." },
  { step: "03", title: "Host", text: "Run on AWS and cared for, so it stays live and fast." },
];

// Awards, wins and grants (from LinkedIn and X).
export const awards = [
  { title: "Certificate of Recognition", detail: "Black Boys Code · 2026" },
  { title: "Agentic Engineering Grant for HowFar", detail: "Superteam · 2026" },
  { title: "1st place, Startup Village Nigeria for PAJ Cash", detail: "Superteam × Solana Foundation · 2025 · $2,500", featured: true },
  { title: "Grant: Technical Illustration Workshop", detail: "Solana Foundation Nigeria Grants · 2025 · $1,000" },
  { title: "3rd place, Talent Olympics", detail: "Superteam · 1 of 3 winners from 250 submissions" },
  { title: "3rd place, DevWifHat writing bounty", detail: "Superteam Nigeria · 2024" },
  { title: "6th place, Radar Local Hackathon", detail: "Superteam Nigeria · 2024" },
];

// Proof points from LinkedIn, shown as a stats strip under the hero.
export const trackRecord = [
  { value: "80%", label: "AWS cost cut on a serverless platform" },
  { value: "500+", label: "developers reached through Solana DevRel" },
  { value: "80+", label: "students taught at Black Boys Code" },
  { value: "40+", label: "beta testers on Clarity" },
];

// Photography is coming once the gear arrives. Add images to /public/photography
// and list them here: { src: "/photography/x.jpg", alt: "...", category: "Events" }.
export const photos = [
  { src: "/work/backpack-wallet-illustration.png", alt: "Technical illustration of connecting a Backpack wallet to a Solana dApp", category: "Illustration", width: 1179, height: 666, wide: true },
];
export const photoCategories = ["Weddings", "Events", "Brand & Product", "Portraits"];
