"use client";

import type { DisplayState } from "./display";
import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRightIcon,
  ChartNoAxesColumnIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClockIcon,
  LayersIcon,
  RefreshCwIcon,
  ZapIcon,
} from "lucide-react";
import { SiteLogo } from "@/components/layout/site-logo";
import { useCodingHours } from "@/hooks/use-coding-hours";
import { useNow } from "@/hooks/use-now";
import { projects, whoAmIData, worldClock } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Dial } from "./dial";
import { formatDate, formatDay, formatTime } from "./format";
import { ConsoleScreen } from "./screen";

type Channel = DisplayState["channel"];

const CHANNELS = [
  { id: "projects", label: "Projects", icon: LayersIcon },
  { id: "stack", label: "Stack", icon: ZapIcon },
  { id: "hours", label: "Hours", icon: ChartNoAxesColumnIcon },
  { id: "clock", label: "Clock", icon: ClockIcon },
] as const satisfies { id: Channel; label: string; icon: typeof LayersIcon }[];

const Console = () => {
  const [channel, setChannel] = useState<Channel>("projects");
  const [positions, setPositions] = useState<Record<Channel, number>>({ projects: 0, stack: 0, hours: 0, clock: 0 });
  const [hour12, setHour12] = useState(false);
  const { total, bestDay } = useCodingHours();
  const now = useNow();

  const count = {
    projects: projects.length,
    stack: whoAmIData.skills.length,
    hours: bestDay ? 2 : 1,
    clock: worldClock.length,
  }[channel];
  const index = Math.min(positions[channel], count - 1);
  const project = projects[index] ?? projects[0];
  const { city, timeZone } = worldClock[positions.clock] ?? worldClock[0];
  const time = formatTime(now, timeZone, hour12);
  const date = formatDate(now, timeZone);
  const best = channel === "hours" && index === 1 ? bestDay : undefined;
  const hours = best
    ? { title: "Best day", value: best.text, caption: formatDay(best.date) }
    : { title: "Coding hours", value: total, caption: "All time · WakaTime" };

  const state: DisplayState = {
    channel,
    index,
    count,
    title: { projects: project.name, stack: "Skills and tools", hours: hours.title, clock: city }[channel],
    value: { projects: "", stack: whoAmIData.skills[index] ?? "", hours: hours.value, clock: time }[channel],
    caption: { projects: "", stack: "", hours: hours.caption, clock: date }[channel],
    dayShare: best && best.seconds / 86_400,
  };

  const announcement = {
    projects: project.name,
    stack: state.value,
    hours: best ? `Best day: ${hours.value} on ${hours.caption}` : `Coding hours: ${total}`,
    clock: `Local time in ${city}, ${hour12 ? 12 : 24}-hour clock`,
  }[channel];

  const link = {
    projects: { href: `/projects/${project.slug}`, label: `Open ${project.name}` },
    stack: { href: "/tech", label: "See the tools I use" },
    hours: { href: "/journey", label: "See my journey" },
    clock: null,
  }[channel];

  const choose = (next: number) => {
    setPositions((previous) => ({ ...previous, [channel]: (next + count) % count }));
  };

  return (
    <div className="relative isolate mx-auto w-full max-w-[42rem] min-w-0 before:dot-grid before:absolute before:inset-0 before:-z-1 before:mask-[linear-gradient(black_74%,transparent)] before:opacity-16">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 text-(--detail)">
        {["top-0 left-0", "top-0 right-0"].map((corner) => (
          <span
            key={corner}
            className={cn(
              "absolute size-3 bg-[linear-gradient(currentColor,currentColor),linear-gradient(currentColor,currentColor)] bg-size-[100%_1px,1px_100%] bg-center bg-no-repeat",
              corner,
            )}
          />
        ))}
      </div>

      <div data-console="" role="group" aria-label="Portfolio console">
        <div data-console-body="">
          <div>
            <div data-console-top="" aria-hidden="true">
              <SiteLogo />
              NM–01
              <span data-console-vents="" />
            </div>

            <div data-console-screen="">
              <ConsoleScreen state={state} />
            </div>

            <div data-console-controls="">
              <button
                type="button"
                data-console-key=""
                aria-label="Previous"
                disabled={count === 1}
                onClick={() => choose(index - 1)}
              >
                <ChevronLeftIcon aria-hidden="true" />
              </button>
              <button
                type="button"
                data-console-key=""
                aria-label="Next"
                disabled={count === 1}
                onClick={() => choose(index + 1)}
              >
                <ChevronRightIcon aria-hidden="true" />
              </button>
              {link ? (
                <Link href={link.href} data-console-key="action" aria-label={link.label}>
                  <ArrowUpRightIcon aria-hidden="true" />
                </Link>
              ) : (
                <button
                  type="button"
                  data-console-key="action"
                  aria-label={`Switch to ${hour12 ? 24 : 12}-hour clock`}
                  onClick={() => setHour12(!hour12)}
                >
                  <RefreshCwIcon aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div data-console-side="">
            <div data-console-screws="" aria-hidden="true">
              <span data-console-screw="" />
              <span data-console-screw="" />
            </div>
            <Dial
              label={`Select from ${channel}`}
              index={index}
              count={count}
              valueText={channel === "clock" ? `${city}, ${time}, ${date}` : announcement}
              onChange={choose}
            />
            <div data-console-speaker="" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div role="group" aria-label="Console channel" className="relative z-1 flex justify-center gap-0.75">
        {CHANNELS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            aria-pressed={channel === id}
            onClick={() => setChannel(id)}
            className={cn(
              "flex h-10 items-center justify-center gap-[.44rem] rounded-lg border border-transparent px-[.8rem] text-[.875rem] font-[475] tracking-label text-copy transition-colors hover:bg-muted hover:text-foreground",
              "aria-pressed:border-edge aria-pressed:bg-panel aria-pressed:text-foreground aria-pressed:[&_svg]:text-signal-ink",
              "max-[561px]:h-13.5 max-[561px]:flex-1 max-[561px]:flex-col max-[561px]:gap-1 max-[561px]:px-1 max-[561px]:text-[.79rem] pointer-coarse:min-h-11",
            )}
          >
            <Icon aria-hidden="true" className="size-[1.02rem] stroke-[1.8]" />
            {label}
          </button>
        ))}
      </div>
      <output className="sr-only">{announcement}</output>
    </div>
  );
};

export default Console;
