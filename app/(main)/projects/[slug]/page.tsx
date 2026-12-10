import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "./header";
import { BlurImage } from "@/components/ui/blur-image";
import { defaultMetadata } from "@/lib/metadata.config";
import { projects, SITE_URL } from "@/lib/constants";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const { slug } = await props.params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};

  const url = `${SITE_URL}/projects/${project.slug}`;

  return {
    ...defaultMetadata,
    title: project.name,
    description: project.description,
    alternates: {
      canonical: url,
    },
    keywords: [...(defaultMetadata.keywords ?? []), project.name, ...project.techstack],
    openGraph: {
      ...defaultMetadata.openGraph,
      title: project.name,
      description: project.description,
      url,
    },
    twitter: {
      ...defaultMetadata.twitter,
      title: project.name,
      description: project.description,
    },
  };
}

const Page = async (props: PageProps) => {
  const { slug } = await props.params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return notFound();
  const { name, detailedDescription, imgPath } = project;
  return (
    <>
      <Header {...project} />
      <BlurImage
        src={imgPath}
        width={1280}
        height={832}
        sizes="(min-width: 1024px) 960px, 100vw"
        alt={name}
        className="my-12 rounded-lg"
        lazy={false}
      />
      <div className="prose w-full">
        <p>{detailedDescription}</p>
      </div>
    </>
  );
};

export default Page;
