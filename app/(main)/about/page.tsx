import type { Metadata } from "next";
import WhoAmI from "@/components/about/who-am-i";
import { defaultMetadata } from "@/lib/metadata.config";
import { aboutPage, SITE_URL } from "@/lib/constants";
import { pageWidth } from "@/lib/styles";

export const metadata: Metadata = {
  ...defaultMetadata,
  title: aboutPage.title,
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
  description: aboutPage.metaDesc,
  keywords: [...(defaultMetadata.keywords ?? []), ...aboutPage.metaKeywords],
  openGraph: {
    ...defaultMetadata.openGraph,
    title: aboutPage.metaTitle,
    description: aboutPage.metaDesc,
    url: `${SITE_URL}/about`,
  },
  twitter: {
    ...defaultMetadata.twitter,
    title: aboutPage.metaTitle,
    description: aboutPage.metaDesc,
  },
};

export default function Page() {
  return (
    <div className={pageWidth}>
      <WhoAmI />
    </div>
  );
}
