import type { Metadata } from "next";
import FilteredCerts from "@/components/certs/filtered-certs";
import PageTitle from "@/components/page-title";
import { defaultMetadata } from "@/lib/metadata.config";
import { certPage, SITE_URL } from "@/lib/constants";
import { pageWidth } from "@/lib/styles";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  ...defaultMetadata,
  title: certPage.title,
  alternates: {
    canonical: `${SITE_URL}/certs`,
  },
  description: certPage.metaDesc,
  keywords: [...(defaultMetadata.keywords ?? []), ...certPage.metaKeywords],
  openGraph: {
    ...defaultMetadata.openGraph,
    title: certPage.metaTitle,
    description: certPage.metaDesc,
    url: `${SITE_URL}/certs`,
  },
  twitter: {
    ...defaultMetadata.twitter,
    title: certPage.metaTitle,
    description: certPage.metaDesc,
  },
};

export default function Page() {
  return (
    <div className={cn(pageWidth, "pt-(--page-inset) pb-24 max-[801px]:pb-16")}>
      <PageTitle title={certPage.title} description={certPage.description} />
      <FilteredCerts />
    </div>
  );
}
