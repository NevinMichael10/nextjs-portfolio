import type { Project } from "@/types/project";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";
import { displayCase, groupUnderline, monoLabel, stripe } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { ProjectArt } from "./project-art";

const arrow =
  "size-[1.2rem] shrink-0 stroke-[1.7] text-muted-foreground transition-[translate,color] duration-(--popup) ease-detent group-hover:text-signal-ink motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5";

export const ProjectCard = ({ project }: { project: Project }) => (
  <Link
    href={`/projects/${project.slug}`}
    className="group block min-w-0 self-start rounded-[17px] min-[561px]:max-[801px]:grid min-[561px]:max-[801px]:grid-cols-[44%_auto] min-[561px]:max-[801px]:items-center min-[561px]:max-[801px]:gap-[6%]"
  >
    <div className="relative grid place-items-center overflow-hidden rounded-[1rem] border border-rim bg-[radial-gradient(ellipse_at_37%_10%,var(--background)_-28%,var(--card)_92%)] py-3 before:absolute before:top-3.25 before:left-3.75 before:h-1.25 before:w-11.25 before:bg-(image:--stripe) before:opacity-72">
      <ProjectArt project={project} className="w-[88%]" sizes="(width < 561px) 78vw, (width < 801px) 34vw, 300px" />
    </div>
    <div className="mt-[1.15rem] min-[561px]:max-[801px]:mt-0">
      <h3 className="flex items-start justify-between gap-3 text-[1.43rem] leading-heading font-heading tracking-[-.045em] max-[921px]:text-[1.25rem]">
        <span className={groupUnderline}>{project.name}</span>
        <ArrowUpRightIcon aria-hidden="true" className={cn(arrow, "mt-1")} />
      </h3>
      <p className="mt-[.38rem] max-w-[38ch] text-[1.02rem]/[1.57] text-pretty text-copy">{project.description}</p>
      <p className={cn(monoLabel, "mt-[.9rem] text-[.8rem]")}>{project.techstack.slice(0, 3).join(" · ")}</p>
    </div>
  </Link>
);

export const ProjectGallery = ({ projects }: { projects: Project[] }) => (
  <section
    aria-label="Featured projects"
    className={cn(
      displayCase,
      "grid grid-cols-3 before:absolute before:inset-x-0 before:top-[52%] before:bottom-0 before:-z-1 before:bg-[linear-gradient(transparent,var(--paper)_80%)] max-[801px]:grid-cols-1 max-[801px]:before:hidden",
    )}
  >
    {projects.map((project, index) => (
      <Link
        key={project.slug}
        href={`/projects/${project.slug}`}
        className={cn(
          "group relative flex min-w-0 flex-col pt-[1.6rem] focus-visible:rounded-2xl focus-visible:-outline-offset-4",
          "not-first:before:absolute not-first:before:inset-y-5 not-first:before:left-0 not-first:before:border-l not-first:before:border-dashed not-first:before:border-edge",
          stripe,
          "max-[801px]:grid max-[801px]:grid-cols-[40%_1fr] max-[801px]:items-center max-[801px]:gap-3 max-[801px]:p-3.5 max-[801px]:after:hidden",
          "max-[801px]:not-first:before:inset-x-4 max-[801px]:not-first:before:inset-y-auto max-[801px]:not-first:before:top-0 max-[801px]:not-first:before:border-t max-[801px]:not-first:before:border-l-0",
        )}
      >
        <ProjectArt
          project={project}
          eager={index === 0}
          className="mx-auto w-[88%] max-[801px]:w-full"
          sizes="(width < 801px) 36vw, 330px"
        />
        <div className="mt-[1.1rem] px-[clamp(1.15rem,2vw,2.15rem)] pb-[1.7rem] max-[801px]:m-0 max-[801px]:p-0">
          <h2 className="flex items-start justify-between gap-3 text-[clamp(1.2rem,1.7vw,1.55rem)] leading-heading font-heading tracking-[-.044em]">
            <span className={groupUnderline}>{project.name}</span>
            <ArrowUpRightIcon aria-hidden="true" className={cn(arrow, "mt-1")} />
          </h2>
          <p className="mt-[.35rem] text-pretty text-copy max-[801px]:text-body/control">{project.description}</p>
        </div>
      </Link>
    ))}
  </section>
);

export const ProjectRow = ({ project }: { project: Project }) => (
  <Link
    href={`/projects/${project.slug}`}
    className="group grid grid-cols-[6.4rem_1fr_minmax(0,17rem)_1.25rem] items-center gap-x-6 border-t py-[1.37rem] max-[921px]:grid-cols-[5.4rem_1fr_1.25rem] max-[561px]:grid-cols-[4.4rem_1fr_1.1rem] max-[561px]:gap-x-4 max-[561px]:py-[1.15rem]"
  >
    <Image
      src={project.screen.src}
      alt=""
      width={project.screen.width}
      height={project.screen.height}
      sizes="104px"
      className="aspect-[1.55] w-full rounded-lg border border-edge object-cover object-left-top"
    />
    <span className="min-w-0">
      <strong className={cn("block text-[1.14rem] leading-heading font-[550] tracking-[-.032em] text-balance", groupUnderline)}>
        {project.name}
      </strong>
      <span className="mt-1 block text-pretty text-copy max-[561px]:text-body/control">{project.description}</span>
    </span>
    <span className={cn(monoLabel, "text-right text-pretty max-[921px]:hidden")}>{project.techstack.join(" · ")}</span>
    <ArrowUpRightIcon aria-hidden="true" className={arrow} />
  </Link>
);
