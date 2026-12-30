import { displayCase, stripe } from "@/lib/styles";
import { JOURNEY_TRACKS, journeyYears } from "@/lib/timeline";
import { cn } from "@/lib/utils";

const Timeline = () => {
  const { first, last } = journeyYears();
  const span = last - first;
  const years = Array.from({ length: span + 1 }, (_, i) => first + i);
  const toPercent = (year: number) => ((year - first) / span) * 100;

  return (
    <div
      aria-hidden="true"
      className={cn(displayCase, stripe, "px-[clamp(1.1rem,3vw,2.6rem)] pt-[clamp(3rem,4.4vw,4rem)] pb-[clamp(1.2rem,2vw,1.8rem)]")}
    >
      <div className="grid gap-[clamp(.9rem,1.3vw,1.15rem)]">
        {JOURNEY_TRACKS.map((track) => {
          const left = toPercent(track.start);
          const width = toPercent(track.end ?? last) - left;

          return (
            <div key={track.id}>
              <p className="mb-1.5 flex text-[.88rem] leading-tight font-medium">
                <span style={{ flex: `0 1 ${left}%` }} />
                <span className="shrink-0 whitespace-nowrap">{track.label}</span>
              </p>
              <div className="relative h-3 rounded-[3px] bg-foreground/6">
                <span
                  className={cn(
                    "absolute inset-y-0 rounded-[3px]",
                    track.work ? "bg-orange" : "bg-foreground/75",
                    track.end === undefined && "rounded-r-none mask-[linear-gradient(90deg,black_70%,transparent)]",
                  )}
                  style={{ left: `${left}%`, width: `${width}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="relative mt-6 h-9 font-mono text-[.78rem] text-muted-foreground">
        <span className="absolute inset-x-0 top-0 h-2 bg-[repeating-linear-gradient(90deg,var(--edge-hover)_0_1px,transparent_1px_calc((100%-1px)/var(--ticks)))]" style={{ "--ticks": span * 4 } as React.CSSProperties} />
        {years.map((year, i) => (
          <span
            key={year}
            className={cn(
              "absolute top-0 flex -translate-x-1/2 flex-col items-center gap-1 before:h-3.5 before:w-px before:bg-foreground/55",
              i % 3 !== 1 && "max-[801px]:[&>b]:hidden",
              i === 0 && "translate-x-0 items-start",
              i === years.length - 1 && "-translate-x-full items-end",
            )}
            style={{ left: `${toPercent(year)}%` }}
          >
            <b className="font-normal">{year}</b>
          </span>
        ))}
      </div>

      <div className="mt-2 flex gap-5 text-[.85rem] text-copy">
        <span className="flex items-center gap-2 before:size-2 before:rounded-[20%] before:bg-orange">Experience</span>
        <span className="flex items-center gap-2 before:size-2 before:rounded-[20%] before:bg-foreground/75">Education</span>
      </div>
    </div>
  );
};

export default Timeline;
