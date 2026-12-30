import Link from "next/link";
import { LayersIcon, MailIcon, RouteIcon } from "lucide-react";
import Console from "@/components/console/console";
import { ExternalLink } from "@/components/ui/external-link";
import { authorName, contactInfo, introText, SOCIAL_LINKS } from "@/lib/constants";
import { actionStyle, primaryActionStyle, titleDot } from "@/lib/styles";
import { cn } from "@/lib/utils";
import RotatingWord from "./rotating-word";

const Hero = () => {
  return (
    <section
      aria-labelledby="home-title"
      className={cn(
        "grid min-h-[clamp(520px,44.7vw,662px)] grid-cols-[48%_1fr] items-center gap-[3%] pt-[clamp(2.4rem,3.6vw,4.4rem)] pb-[clamp(3rem,4.55vw,5.5rem)]",
        "max-[801px]:min-h-0 max-[801px]:grid-cols-1 max-[801px]:gap-8 max-[801px]:pt-[3rem] max-[801px]:pb-[2.8rem]",
      )}
    >
      <div className="min-w-0 max-[801px]:text-center">
        <h1
          id="home-title"
          className={cn(
            "-ml-[.056em] text-[clamp(3.9rem,6.55vw,5.95rem)] leading-display font-heading tracking-display whitespace-nowrap",
            "max-[1001px]:text-[6.7vw] max-[801px]:text-[clamp(2.75rem,12.6vw,5.5rem)]",
            titleDot,
          )}
        >
          {authorName}
        </h1>
        <p className="mt-[1.4rem] text-[clamp(1.12rem,1.53vw,1.39rem)] leading-copy tracking-[-.019em] text-copy max-[921px]:text-[1.085rem] max-[801px]:mx-auto max-[801px]:mt-[1.15rem] max-[801px]:max-w-[27em]">
          <span className="min-[561px]:block">{introText.greetingLeft} <RotatingWord /></span>{" "}
          <span className="min-[561px]:block">
            {introText.greetingRight}
          </span>
        </p>
        <p className="mt-[.9rem] mb-[1.9rem] font-mono text-[.84rem] tracking-label text-muted-foreground max-[801px]:mb-[1.5rem]">
          {introText.location}
        </p>

        <div className="flex flex-wrap items-center gap-[.82rem] max-[921px]:gap-2.5 max-[801px]:justify-center">
          <Link href="/projects" className={primaryActionStyle}>
            <LayersIcon aria-hidden="true" />
            See projects
          </Link>
          <Link href="/journey" className={actionStyle}>
            <RouteIcon aria-hidden="true" />
            My journey
          </Link>
        </div>

        <div className="mt-[1.4rem] -ml-2.5 flex items-center text-copy max-[801px]:mt-[1rem] max-[801px]:ml-0 max-[801px]:justify-center [&_a]:grid [&_a]:size-11 [&_a]:place-items-center [&_a]:transition-colors [&_a:hover]:text-foreground [&_svg]:size-[1.25rem]">
          {SOCIAL_LINKS.map(({ href, title, icon: Icon }) => (
            <ExternalLink key={href} href={href} aria-label={title}>
              <Icon aria-hidden="true" />
            </ExternalLink>
          ))}
          <a href={`mailto:${contactInfo.email}`} aria-label="Email">
            <MailIcon aria-hidden="true" className="stroke-[1.7]" />
          </a>
        </div>
      </div>

      <Console />
    </section>
  );
};

export default Hero;
