import type { Project } from "@/types/project";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { ArrowUpRightIcon } from "lucide-react";
import { ProjectArt } from "@/components/projects/project-art";
import { ExternalLink } from "@/components/ui/external-link";
import { GITHUB_USERNAME } from "@/lib/constants";
import { actionStyle, displayCase, primaryActionStyle, stripe, titleDot } from "@/lib/styles";
import { cn } from "@/lib/utils";

type HeaderProps = Project;

const Header = (props: HeaderProps) => {
  const { name, description, techstack, website, github } = props;

  const repo = github?.split("/").pop();

  return (
    <article className="grid items-center gap-8 min-[801px]:grid-cols-[46%_1fr] min-[801px]:gap-[5%] min-[961px]:grid-cols-[49%_1fr] min-[961px]:gap-[6%]">
      <div
        className={cn(displayCase, stripe, "grid h-full place-items-center py-8 min-[801px]:min-h-[clamp(22rem,35vw,32rem)]")}
      >
        <ProjectArt
          project={props}
          eager
          className="w-[90%] max-[801px]:max-w-110"
          sizes="(width < 801px) 78vw, 480px"
        />
      </div>

      <div className="min-w-0 wrap-anywhere">
        <h1
          className={cn(
            "-ml-[.056em] leading-display font-heading tracking-display text-balance",
            name.length > 20
              ? "text-[clamp(2.1rem,3.5vw,3.2rem)] leading-[1.08] tracking-heading"
              : "text-[clamp(2.65rem,5vw,4.65rem)]",
            titleDot,
          )}
        >
          {name}
        </h1>
        <p className="mt-[.9rem] text-[1.18rem]/[1.55] font-emphasis text-pretty">{description}</p>

        <dl className="mt-[1.4rem] mb-[1.6rem] border-b text-[.915rem] text-copy [&_dd]:text-right [&_dd]:text-pretty [&_dd]:text-foreground [&_dt]:shrink-0 [&>div]:flex [&>div]:justify-between [&>div]:gap-6 [&>div]:border-t [&>div]:py-[.72rem]">
          <div>
            <dt>Stack</dt>
            <dd>{techstack.join(" · ")}</dd>
          </div>
          {website && (
            <div>
              <dt>Website</dt>
              <dd>{new URL(website).hostname.replace(/^www\./, "")}</dd>
            </div>
          )}
          {github && (
            <div>
              <dt>Repository</dt>
              <dd>
                {GITHUB_USERNAME}/{repo}
              </dd>
            </div>
          )}
        </dl>

        <div className="flex flex-wrap items-center gap-[.65rem]">
          {website && (
            <ExternalLink href={website} className={primaryActionStyle}>
              <ArrowUpRightIcon aria-hidden="true" />
              Visit Website
            </ExternalLink>
          )}
          {github && (
            <ExternalLink href={github} className={website ? actionStyle : primaryActionStyle}>
              <SiGithub aria-hidden="true" />
              View on GitHub
            </ExternalLink>
          )}
        </div>
      </div>
    </article>
  );
};

export default Header;
