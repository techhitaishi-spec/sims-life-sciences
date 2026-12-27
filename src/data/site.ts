export const site = {
  name: "SIMS College of Life Sciences",
  group: "SIMS Group of Institutions",
  groupUrl: "https://www.simscollege.ac.in/",
  phones: [
    { label: "+91 98495 03803", href: "tel:+919849503803" },
    { label: "0863 222 5201", href: "tel:+918632225201" },
  ],
  email: "lifesciences@simscollege.ac.in",
  address: "Guntur to Vijayawada Highway, Mangaldas Nagar, Guntur, Andhra Pradesh 522509",
  directions: "https://www.google.com/maps/search/?api=1&query=SIMS+College+of+Life+Sciences+Guntur",
  map: "https://www.google.com/maps?q=SIMS+College+of+Life+Sciences+Guntur&output=embed",
};

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/$/, "");

/** "Courses" sits first in the bar and opens a panel, so it is not in this list. */
export const nav = [
  { label: "About", href: "/about" },
  { label: "Laboratories", href: "/laboratories" },
  { label: "Admissions", href: "/admissions" },
  { label: "Careers", href: "/careers" },
  { label: "Campus", href: "/campus" },
  { label: "Contact", href: "/contact" },
];
