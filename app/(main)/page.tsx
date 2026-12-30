import type { Metadata } from "next";
import AboutMe from "@/components/home/about-me";
import FeaturedProjects from "@/components/home/featured-projects";
import GetInTouch from "@/components/home/get-in-touch";
import Hero from "@/components/home/hero";
import JourneyPreview from "@/components/home/journey-preview";
import { defaultMetadata } from "@/lib/metadata.config";
import { authorName, homePage, SITE_NAME, SITE_URL, SOCIAL_LINKS, whoAmIData } from "@/lib/constants";
import { pageWidth } from "@/lib/styles";

export const metadata: Metadata = {
  ...defaultMetadata,
  title: homePage.title,
  alternates: {
    canonical: SITE_URL,
  },
  description: homePage.metaDesc,
  keywords: [...(defaultMetadata.keywords ?? []), ...homePage.metaKeywords],
  openGraph: {
    ...defaultMetadata.openGraph,
    title: homePage.metaTitle,
    description: homePage.metaDesc,
    url: `${SITE_URL}`,
  },
  twitter: {
    ...defaultMetadata.twitter,
    title: homePage.metaTitle,
    description: homePage.metaDesc,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      author: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: authorName,
      url: SITE_URL,
      jobTitle: whoAmIData.bio.role,
      sameAs: SOCIAL_LINKS.map((link) => link.href),
    },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div className={pageWidth}>
        <Hero />
        <FeaturedProjects />
        <AboutMe />
        <JourneyPreview />
        <GetInTouch />
      </div>
    </>
  );
}
