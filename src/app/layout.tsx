import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MotionRoot } from "@/components/MotionRoot";
import { site, siteUrl } from "@/data/site";
import "@/styles/base.css";
import "@/styles/components.css";
import "@/styles/home.css";
import "@/styles/pages.css";

const ysabeau = localFont({ src: "./fonts/ysabeau-latin-wght-normal.woff2", weight: "1 1000", variable: "--font-ysabeau", display: "swap" });
// Used only for the letters A, T, G and C.
const mono = localFont({ src: "./fonts/spline-sans-mono-latin-wght-normal.woff2", weight: "300 700", variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${site.name}, Guntur | B.Sc, B.Com and M.Sc`, template: `%s | ${site.name}` },
  description: "SIMS College of Life Sciences in Guntur teaches B.Sc courses from microbiology to data science, B.Com Computer Applications and two M.Sc courses, affiliated to Acharya Nagarjuna University.",
  openGraph: { type: "website", siteName: site.name, locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#1c110b" };

const schema = {
  "@context": "https://schema.org", "@type": "CollegeOrUniversity", name: site.name, url: siteUrl, email: site.email, telephone: site.phones[0].label,
  parentOrganization: { "@type": "EducationalOrganization", name: site.group, url: site.groupUrl },
  address: { "@type": "PostalAddress", streetAddress: "Guntur to Vijayawada Highway, Mangaldas Nagar", addressLocality: "Guntur", addressRegion: "Andhra Pradesh", postalCode: "522509", addressCountry: "IN" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${ysabeau.variable} ${mono.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: "document.documentElement.setAttribute('data-js','')" }} /></head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <MotionRoot />
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </body>
    </html>
  );
}
