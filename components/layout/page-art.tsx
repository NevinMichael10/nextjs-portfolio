"use client";

import type { CSSProperties } from "react";
import type { Certificate } from "@/types/certificate";
import type { Project } from "@/types/project";
import Image from "next/image";
import { ArrowUpRightIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { NamePlate, Plate } from "@/components/about/name-plate";
import { formatDate, formatTime } from "@/components/console/format";
import { ConsoleScreen } from "@/components/console/screen";
import { ProjectMonitor } from "@/components/projects/project-art";
import { STACK_ICONS } from "@/components/tech/stack-icons";
import { useNow } from "@/hooks/use-now";
import { certificates, projects, worldClock } from "@/lib/constants";
import { JOURNEY_TRACKS, journeyYears } from "@/lib/timeline";
import { cn } from "@/lib/utils";
import { SiteLogo } from "./site-logo";

function HomeArt() {
  const now = useNow();
  const { city, timeZone } = worldClock[0];

  return (
    <div data-console="" className="w-full">
      <div data-console-body="">
        <div>
          <div data-console-top="">
            <SiteLogo />
            NM–01
            <span data-console-vents="" />
          </div>
          <div data-console-screen="">
            <ConsoleScreen
              state={{
                channel: "clock",
                index: 0,
                count: worldClock.length,
                title: city,
                value: formatTime(now, timeZone, false),
                caption: formatDate(now, timeZone),
              }}
            />
          </div>
          <div data-console-controls="">
            <span data-console-key="">
              <ChevronLeftIcon />
            </span>
            <span data-console-key="">
              <ChevronRightIcon />
            </span>
            <span data-console-key="action">
              <ArrowUpRightIcon />
            </span>
          </div>
        </div>
        <div data-console-side="">
          <div data-console-screws="">
            <span data-console-screw="" />
            <span data-console-screw="" />
          </div>
          <div data-console-dial="">
            <div data-console-knob="" style={{ "--angle": "-42deg" } as CSSProperties}>
              <span />
            </div>
          </div>
          <div data-console-speaker="" />
        </div>
      </div>
    </div>
  );
}

function JourneyArt() {
  const { first, last } = journeyYears();
  const toX = (year: number) => 24 + ((year - first) / (last - first)) * 552;
  const years = Array.from({ length: last - first + 1 }, (_, i) => first + i);

  return (
    <Plate tilt="-5deg">
      <div className="flex items-center gap-[3cqw] px-[1cqw] font-medium">
        <SiteLogo className="h-[5.4cqw]" />
        <span className="text-[4.2cqw] tracking-label">
          {JOURNEY_TRACKS[JOURNEY_TRACKS.length - 1].period.split(" - ")[0]} – Present
        </span>
        <span className="ml-auto h-[3.4cqw] w-[20cqw] bg-[repeating-linear-gradient(112deg,var(--plate-soft)_0_.8cqw,transparent_.8cqw_2cqw)] opacity-70" />
      </div>
      <div data-plate-inset="">
        <svg viewBox="0 0 600 312" className="block w-full font-mono">
          {JOURNEY_TRACKS.map((track, i) => {
            const x = toX(track.start);
            return (
              <g key={track.id}>
                <rect x="24" y={22 + i * 38} width="552" height="20" rx="4" fill="#ffffff14" />
                <rect
                  x={x}
                  y={22 + i * 38}
                  width={toX(track.end ?? last) - x}
                  height="20"
                  rx="4"
                  fill={track.work ? "#ff6321" : "#f4f4f4"}
                />
              </g>
            );
          })}
          {years.map((year, i) => (
            <g key={year}>
              <rect x={toX(year) - 1} y="258" width="2.5" height={i % 4 === 0 ? 18 : 10} fill="#8d8d90" />
              {i % 4 === 0 && (
                <text x={toX(year)} y="304" fontSize="25" fill="#b5b5b8" textAnchor={i === 0 ? "start" : "middle"}>
                  {year}
                </text>
              )}
            </g>
          ))}
        </svg>
      </div>
    </Plate>
  );
}

function CertificateArt({ certificate, stacked = false }: { certificate: Certificate; stacked?: boolean }) {
  const sheet =
    "aspect-[1.3] w-full rounded-[5px] bg-white [grid-area:1/1] shadow-[0_1px_2px_#0003,0_14px_24px_-12px_#13151a66] dark:brightness-90";

  return (
    <div className="mx-auto grid w-[88%]">
      {stacked && (
        <>
          <span className={cn(sheet, "translate-x-[3%] -translate-y-[1%] rotate-[5deg]")} />
          <span className={cn(sheet, "translate-x-[1%] rotate-[1deg]")} />
        </>
      )}
      <div className={cn(sheet, "rotate-[-4deg] p-[2.5%]")}>
        <Image
          src={certificate.imgPath}
          alt=""
          width={640}
          height={492}
          sizes="320px"
          loading="eager"
          className="size-full object-contain"
        />
      </div>
    </div>
  );
}

function MonitorArt({ project }: { project: Project }) {
  return <ProjectMonitor project={project} sizes="320px" eager />;
}

function TechArt() {
  const keys = STACK_ICONS.slice(0, 18);
  const lit = keys.findIndex((item) => item.name === "Next.js");

  return (
    <div
      data-keypad=""
      className="mx-auto w-[92%] -rotate-4"
      style={{ "--columns": 6, "--unit": "calc(100cqw / 480 * 10)" } as CSSProperties}
    >
      <div>
        <div data-keypad-screen="" className="font-mono" style={{ gap: "3cqw", minHeight: "12cqw", padding: "0 4cqw" }}>
          <span className="size-[2.6cqw] shrink-0 rounded-[20%] bg-orange" />
          <span className="text-[5.2cqw] tracking-label">{keys[lit]?.name}</span>
          <span className="ml-auto text-[4.2cqw] text-white/65">
            {String(lit + 1).padStart(2, "0")} / {STACK_ICONS.length}
          </span>
        </div>
        <div data-keypad-keys="">
          {keys.map(({ name, icon: Icon }, i) => (
            <span key={name} data-lit={i === lit ? "" : undefined}>
              <Icon title="" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

const PAGE_ART = {
  Home: { ratio: 1.4, Art: HomeArt },
  About: { ratio: 1.15, Art: NamePlate },
  Projects: { ratio: 1.34, Art: () => <MonitorArt project={projects[0]} /> },
  Journey: { ratio: 1.36, Art: JourneyArt },
  Certs: { ratio: 1.1, Art: () => <CertificateArt certificate={certificates[0]} stacked /> },
  Tech: { ratio: 1.26, Art: TechArt },
};

export type PageName = keyof typeof PAGE_ART;
export type PreviewSubject = { page: PageName } | { project: Project } | { certificate: Certificate };

function pictureOf(subject: PreviewSubject) {
  if ("page" in subject) {
    const { ratio, Art } = PAGE_ART[subject.page];
    return { ratio, picture: <Art /> };
  }
  if ("project" in subject) return { ratio: 1.34, picture: <MonitorArt project={subject.project} /> };
  return { ratio: 1.24, picture: <CertificateArt certificate={subject.certificate} /> };
}

export function PreviewArt({ subject }: { subject: PreviewSubject }) {
  const { ratio, picture } = pictureOf(subject);
  return (
    <div className="[--plate-text:0px]" style={{ width: `min(94cqw, ${ratio * 100}cqh)` }}>
      {picture}
    </div>
  );
}
