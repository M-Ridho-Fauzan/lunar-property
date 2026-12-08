const brand = {
  name: "Lunar",
  detail: "Property",
};

const name = `${brand.name} ${brand.detail}`;

export const siteConfig = {
  brand,
  name,
  // Preview address for reference. Production uses the verified SITE_ORIGIN.
  url: "https://lunar-property.vercel.app",
  description: `Explore the ${name} apartment collection by location, room size and rental terms.`,
  author: "Ridho Fauzan",
  language: "en",
  dateLocale: "en-GB",
  timeZone: { id: "Asia/Jakarta", label: "Jakarta time" },
  defaultTheme: "system",
  homepage: { featuredApartmentLimit: 3 },
  // Match these paths to the App Router folders when moving a page.
  routes: {
    home: "/",
    apartments: "/apartemen",
    inquiryDemo: "/prototype/inquiry",
  },
  navigation: {
    apartments: "Apartments",
    about: { slug: "about", label: "About" },
    contact: { slug: "contact", label: "Contact" },
    inquiryDemo: "Inquiry demo",
  },
  // Public links only. Verified WhatsApp contact is resolved by site-policy.ts.
  links: {
    instagram: "",
    personalSite: "",
  },
};

export type SiteConfig = typeof siteConfig;
