import Link from "next/link";
import { ArrowRightIcon, MailIcon } from "lucide-react";
import { getAge } from "@/lib/age";
import { aboutPage, contactInfo, experiences, whoAmIData } from "@/lib/constants";
import { actionStyle, pageTitle, primaryActionStyle, sectionHeading, splitSection } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { Age } from "./age";
import { NamePlate } from "./name-plate";

const line = "flex items-baseline gap-[2em] not-first:mt-4 not-first:border-t not-first:pt-4 max-[801px]:gap-[1.15em]";

export default function WhoAmI() {
  return (
    <>
      <section className="grid grid-cols-[46%_1fr] items-center gap-[4%] pt-[clamp(2.5rem,4.4vw,4.6rem)] pb-[clamp(2.8rem,5vw,5rem)] max-[801px]:grid-cols-1 max-[801px]:gap-4 max-[801px]:pt-(--page-inset) max-[801px]:pb-[2.15rem]">
        <div>
          <h1 className={cn(pageTitle, "min-[801px]:text-[clamp(3.5rem,6.5vw,5.95rem)]")}>{aboutPage.title}</h1>
          <p className="mt-[1.42rem] max-w-[23em] text-[clamp(1.09rem,1.48vw,1.34rem)] leading-[1.57] text-pretty text-copy max-[801px]:mt-[1.1rem] max-[801px]:max-w-[31em]">
            {aboutPage.description}
          </p>
        </div>
        <div className="relative isolate mx-auto w-full max-w-135 before:dot-grid before:absolute before:inset-0 before:-z-1 before:mask-[radial-gradient(ellipse,black_59%,transparent_83%)] before:opacity-16">
          <NamePlate />
        </div>
      </section>

      <div className="[&_section>div]:max-w-[41em] [&_section>div]:text-[clamp(1.06rem,1.38vw,1.2rem)] [&_section>div]:leading-[1.7] [&_section>div]:tracking-[-.015em] [&_section>div]:text-copy">
        <section className={splitSection}>
          <h2 className={sectionHeading}>Who am I</h2>
          <div>
            <p className="text-pretty">
              I&apos;m a <strong className="font-medium text-foreground">{whoAmIData.bio.role}</strong>, currently{" "}
              <strong className="font-medium text-foreground">
                <Age buildAge={getAge(whoAmIData.bio.birthDate)} />
              </strong>{" "}
              years old. {whoAmIData.bio.description}
            </p>
          </div>
        </section>

        <section className={splitSection}>
          <h2 className={sectionHeading}>Why me?</h2>
          <div>
            <ul>
              {whoAmIData.whyMe.map((reason, index) => (
                <li key={reason.id} className={line}>
                  <span aria-hidden="true" className="font-mono text-[.91rem] text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-pretty">{reason.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={splitSection}>
          <h2 className={sectionHeading}>Skills and tools</h2>
          <div>
            <ul className="flex flex-wrap gap-2">
              {whoAmIData.skills.map((skill) => (
                <li key={skill} className="rounded-[7px] border bg-panel px-3 py-1.5 text-[.93rem] leading-normal text-foreground shadow-key">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={splitSection}>
          <h2 className={sectionHeading}>Experience</h2>
          <div>
            <ol>
              {experiences.map((item) => (
                <li key={item.id} className={cn(line, "justify-between max-[561px]:flex-col max-[561px]:gap-1")}>
                  <span>
                    <span className="block text-foreground">{item.title}</span>
                    <span className="block text-[.95em]">{item.organization}</span>
                  </span>
                  <span className="shrink-0 font-mono text-[.88rem] text-muted-foreground">{item.date}</span>
                </li>
              ))}
            </ol>
            <Link
              href="/journey"
              className="mt-6 inline-flex items-center gap-2 text-foreground underline decoration-edge underline-offset-4 hover:decoration-orange"
            >
              See the full journey
            </Link>
          </div>
        </section>

        <section className={splitSection}>
          <h2 className={sectionHeading}>About this site</h2>
          <div>
            <dl>
              {Object.entries(whoAmIData.aboutThisSite).map(([key, value]) => (
                <div key={key} className={cn(line, "flex-wrap justify-between gap-x-6 gap-y-1 max-[801px]:gap-y-1")}>
                  <dt className="font-[520] text-foreground">{key}</dt>
                  <dd className="font-mono text-[.91rem] text-muted-foreground">
                    {Array.isArray(value) ? value.join(" · ") : value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className={splitSection}>
          <h2 className={sectionHeading}>{contactInfo.promptHeading}</h2>
          <div>
            <p>{contactInfo.promptText}</p>
            <div className="mt-[1.3em] flex flex-wrap items-center gap-[.82rem]">
              <a href={`mailto:${contactInfo.email}`} className={primaryActionStyle}>
                <MailIcon aria-hidden="true" />
                {contactInfo.email}
              </a>
              <Link href="/projects" className={actionStyle}>
                See projects
                <ArrowRightIcon aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
