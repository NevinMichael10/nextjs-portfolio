import type { Metadata } from "next";
import { SiGithub } from "@icons-pack/react-simple-icons";
import PageTitle from "@/components/page-title";
import FilteredProjects from "@/components/projects/filtered-projects";
import { ExternalLink } from "@/components/ui/external-link";
import { defaultMetadata } from "@/lib/metadata.config";
import { projectPage, SITE_GITHUB_URL, SITE_URL } from "@/lib/constants";
import { collectionAction, pageWidth } from "@/lib/styles";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  ...defaultMetadata,
  title: projectPage.title,
  alternates: {
    canonical: `${SITE_URL}/projects`,
  },
  description: projectPage.metaDesc,
  keywords: [...(defaultMetadata.keywords ?? []), ...projectPage.metaKeywords],
  openGraph: {
    ...defaultMetadata.openGraph,
    title: projectPage.metaTitle,
    description: projectPage.metaDesc,
    url: `${SITE_URL}/projects`,
  },
  twitter: {
    ...defaultMetadata.twitter,
    title: projectPage.metaTitle,
    description: projectPage.metaDesc,
  },
};

export default function Page() {
  return (
    <div className={cn(pageWidth, "pt-(--page-inset) pb-24 max-[801px]:pb-16")}>
      <PageTitle title={projectPage.title} description={projectPage.description}>
        <ExternalLink
          href={SITE_GITHUB_URL}
          aria-label="GitHub"
          className={cn(collectionAction, "shrink-0 max-[481px]:w-11 max-[481px]:px-0")}
        >
          <SiGithub aria-hidden="true" />
          <span className="max-[481px]:hidden">GitHub</span>
        </ExternalLink>
      </PageTitle>
      <FilteredProjects />
    </div>
  );
}
