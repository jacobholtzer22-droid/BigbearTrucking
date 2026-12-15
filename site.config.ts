export const siteConfig = {
  businessName: "Big Bear Truck Repair",
  legalName: "Big Bear Truck Repair Inc.",
  url: "https://www.bigbeartruckrepair.com",
  phoneDisplay: "(616) 329-0848",
  phoneE164: "+16163290848",
  email: "bigbeartruckrepair@gmail.com",
  city: "Wyoming",
  state: "MI",
  zip: "49519",
  tagline: "Rain, sleet, or snow we keep you on the go 24 hours a day.",
  serviceAreas: [
    "Wyoming",
    "Grand Rapids",
    "Kalamazoo",
    "Muskegon",
    "All of West Michigan",
  ],
  hours: {
    monday: { open: "00:00", close: "23:59", closed: false },
    tuesday: { open: "00:00", close: "23:59", closed: false },
    wednesday: { open: "00:00", close: "23:59", closed: false },
    thursday: { open: "00:00", close: "23:59", closed: false },
    friday: { open: "00:00", close: "23:59", closed: false },
    saturday: { open: "00:00", close: "23:59", closed: false },
    sunday: { open: "00:00", close: "00:00", closed: true },
  },
  hoursDisplay: "24-hour service, Monday through Saturday",
  // Read from the Google Business Profile 2026-08-04 (seo/FACTS.md).
  googleRating: { rating: "5.0", count: 13 },
  // Google Business Profile, 2026-08-04 (seo/FACTS.md).
  paymentsDisplay: "Credit and debit cards accepted",
  sameAs: [
    "https://www.facebook.com/Bigbeartruckrepair1",
    "https://www.yelp.com/biz/big-bear-truck-repair-grand-rapids",
  ],
  contactEndpoint: "/api/contact",
  // The client's slug on the platform. Contact form leads are filed under it.
  businessSlug: "big-bear-truck-repair",
  services: [
    {
      slug: "truck-repair",
      name: "General Truck Repairs",
      shortName: "Truck Repair",
      description: "From minor fixes to major overhauls, we handle the full range of commercial truck repairs to keep your fleet on the road.",
      metaDescription: "24-hour commercial truck repair across West Michigan. Brakes, axles, radiators, and air leak repairs, minor fixes to major overhauls. Call Big Bear at (616) 329-0848.",
    },
    {
      slug: "truck-diagnostics",
      name: "Truck Diagnostics",
      shortName: "Diagnostics",
      description: "Advanced diagnostic technology and expert knowledge to pinpoint problems with precision, so you only pay for what needs fixing.",
      metaDescription: "Expert truck diagnostics across West Michigan. We pinpoint the real problem so you only pay for what needs fixing. Call Big Bear at (616) 329-0848.",
    },
    {
      slug: "fleet-maintenance",
      name: "Fleet Maintenance",
      shortName: "Fleet Maintenance",
      description: "Proactive maintenance programs designed to keep your trucks in peak condition and prevent breakdowns before they happen.",
      metaDescription: "Fleet maintenance across West Michigan. Scheduled service keeps your trucks running and prevents costly breakdowns. Call Big Bear at (616) 329-0848.",
    },
    {
      slug: "roadside-assistance",
      name: "Roadside Assistance & Emergency Repair",
      shortName: "Roadside Assistance",
      metaTitle: "Roadside Assistance",
      description: "Broken down on the road? We respond fast with the tools and expertise to get you moving again, day or night.",
      metaDescription: "24-hour roadside truck repair across West Michigan. Broke down? We come to you. Call Big Bear at (616) 329-0848, Monday through Saturday.",
    },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
