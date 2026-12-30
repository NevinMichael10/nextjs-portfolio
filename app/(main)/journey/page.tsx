import type { Metadata } from "next";
import PageTitle from "@/components/page-title";
import Experience from "@/components/journey/experience";
import Education from "@/components/journey/education";
import Timeline from "@/components/journey/timeline";
import { defaultMetadata } from "@/lib/metadata.config";
import { journeyPage, SITE_URL } from "@/lib/constants";
import { pageWidth } from "@/lib/styles";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  ...defaultMetadata,
  title: journeyPage.title,
  alternates: {
    canonical: `${SITE_URL}/journey`,
  },
  description: journeyPage.metaDesc,
  keywords: [...(defaultMetadata.keywords ?? []), ...journeyPage.metaKeywords],
  openGraph: {
    ...defaultMetadata.openGraph,
    title: journeyPage.metaTitle,
    description: journeyPage.metaDesc,
    url: `${SITE_URL}/journey`,
  },
  twitter: {
    ...defaultMetadata.twitter,
    title: journeyPage.metaTitle,
    description: journeyPage.metaDesc,
  },
};

export default function Page() {
  return (
    <div className={cn(pageWidth, "pt-(--page-inset) pb-8")}>
      <PageTitle title={journeyPage.title} description={journeyPage.description} />
      <Timeline />
      <div className="mt-[clamp(2.8rem,5vw,4.6rem)]">
        <Experience />
        <Education />
      </div>
    </div>
  );
}
