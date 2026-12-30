import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "./header";
import Image from "next/image";
import Link from "next/link";
import { defaultMetadata } from "@/lib/metadata.config";
import { projects, SITE_URL } from "@/lib/constants";
import { displayCase, pageWidth, sectionHeading, splitSection } from "@/lib/styles";
import { cn } from "@/lib/utils";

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

/** Breaks a long description into short paragraphs without touching the wording. */
function toParagraphs(text: string, sentencesPerParagraph = 3) {
  const sentences = text.split(/(?<=[.!?])\s+(?=[A-Z])/);
  const paragraphs: string[] = [];
  for (let i = 0; i < sentences.length; i += sentencesPerParagraph) {
    paragraphs.push(sentences.slice(i, i + sentencesPerParagraph).join(" "));
  }
  return paragraphs;
}

const adjacentLink =
  "group block w-fit max-w-full leading-[1.38] [&_small]:mb-[.3rem] [&_small]:block [&_small]:text-[.89rem] [&_small]:text-muted-foreground [&_strong]:text-[1.1rem] [&_strong]:font-[550] [&_strong]:tracking-[-.026em] hover:[&_strong]:underline hover:[&_strong]:decoration-orange hover:[&_strong]:underline-offset-5";

const Page = async (props: PageProps) => {
  const { slug } = await props.params;
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  if (!project) return notFound();
  const previous = projects[index - 1];
  const next = projects[index + 1];
  const { name, detailedDescription, screen } = project;

  return (
    <div className={cn(pageWidth, "pt-[2.6rem] pb-24 max-[801px]:pt-(--page-inset) max-[801px]:pb-16")}>
      <nav
        aria-label="Breadcrumb"
        className="mb-10 text-[.97rem] text-muted-foreground max-[801px]:mb-6"
      >
        <ol className="flex flex-wrap items-center gap-x-[.9rem]">
          <li>
            <Link
              href="/projects"
              className="inline-flex text-foreground decoration-orange underline-offset-5 hover:underline max-[801px]:min-h-11 max-[801px]:items-center"
            >
              Projects
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page">{name}</li>
        </ol>
      </nav>

      <Header {...project} />

      <section className={cn(splitSection, "mt-[clamp(2.8rem,5vw,4.6rem)]")}>
        <h2 className={sectionHeading}>Overview</h2>
        <div className="max-w-[39em] space-y-[1.3em] text-[clamp(1.06rem,1.38vw,1.2rem)] leading-[1.7] tracking-[-.015em] text-pretty text-copy">
          {toParagraphs(detailedDescription).map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <figure className={cn(displayCase, "p-[clamp(.8rem,2.4vw,2.4rem)]")}>
        <Image
          src={screen.src}
          width={screen.width}
          height={screen.height}
          sizes="(width < 801px) 86vw, 1100px"
          alt={`${name} interface`}
          className="mx-auto h-auto max-h-[80svh] w-auto max-w-full rounded-lg border border-edge shadow-float"
        />
      </figure>

      {(previous || next) && (
        <nav aria-label="More projects" className="mt-14 grid grid-cols-2 gap-4 border-t pt-6 max-[801px]:mt-10">
          {previous && (
            <Link href={`/projects/${previous.slug}`} rel="prev" className={adjacentLink}>
              <small>Previous</small>
              <strong>{previous.name}</strong>
            </Link>
          )}
          {next && (
            <Link href={`/projects/${next.slug}`} rel="next" className={cn(adjacentLink, "col-start-2 ml-auto text-right")}>
              <small>Next</small>
              <strong>{next.name}</strong>
            </Link>
          )}
        </nav>
      )}
    </div>
  );
};

export default Page;
