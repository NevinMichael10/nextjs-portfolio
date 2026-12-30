import type { CSSProperties } from "react";
import type { Project } from "@/types/project";
import { ViewTransition } from "react";
import Image from "next/image";
import { SiteLogo } from "@/components/layout/site-logo";
import { projects } from "@/lib/constants";

const TILTS = [-7, 5, -5, 6, -4];

type ProjectArtProps = {
  project: Project;
  className?: string;
  sizes: string;
  eager?: boolean;
};

export function ProjectMonitor({ project, className, sizes, eager = false }: ProjectArtProps) {
  const index = Math.max(0, projects.findIndex((item) => item.slug === project.slug));

  return (
    <div
      data-project-art=""
      data-tone={index % 2 === 0 ? "dark" : "light"}
      className={className}
      style={{ "--tilt": `${TILTS[index % TILTS.length]}deg` } as CSSProperties}
    >
      <div>
        <div data-art-screen="">
          <Image
            src={project.screen.src}
            alt={`Screenshot of ${project.name}`}
            fill
            sizes={sizes}
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager ? "high" : undefined}
            className="object-cover object-left-top"
          />
        </div>
        <div data-art-strip="" aria-hidden="true">
          <SiteLogo />
          <span data-art-vents="" />
          <span data-art-key="" />
        </div>
      </div>
    </div>
  );
}

export function ProjectArt(props: ProjectArtProps) {
  return (
    <ViewTransition name={`project-${props.project.slug}`} share="project-art" default="none">
      <ProjectMonitor {...props} />
    </ViewTransition>
  );
}
