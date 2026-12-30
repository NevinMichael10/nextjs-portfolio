import type { Metadata } from "next";
import PageTitle from "@/components/page-title";
import ItemGrid from "@/components/tech/item-grid";
import Keypad from "@/components/tech/keypad";
import { defaultMetadata } from "@/lib/metadata.config";
import { stackGroups, techPage, SITE_URL } from "@/lib/constants";
import { pageWidth } from "@/lib/styles";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  ...defaultMetadata,
  title: techPage.title,
  alternates: {
    canonical: `${SITE_URL}/tech`,
  },
  description: techPage.metaDesc,
  keywords: [...(defaultMetadata.keywords ?? []), ...techPage.metaKeywords],
  openGraph: {
    ...defaultMetadata.openGraph,
    title: techPage.metaTitle,
    description: techPage.metaDesc,
    url: `${SITE_URL}/tech`,
  },
  twitter: {
    ...defaultMetadata.twitter,
    title: techPage.metaTitle,
    description: techPage.metaDesc,
  },
};

export default function Page() {
  return (
    <div className={cn(pageWidth, "pt-(--page-inset) pb-8")}>
      <PageTitle title={techPage.title} description={techPage.description} />
      <Keypad />
      <div className="mt-[clamp(2.2rem,4vw,4rem)]">
        <ItemGrid stackGroups={stackGroups} />
      </div>
    </div>
  );
}
