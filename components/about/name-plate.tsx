import type { CSSProperties, ReactNode } from "react";
import { SiteLogo } from "@/components/layout/site-logo";
import { authorName, introText, whoAmIData } from "@/lib/constants";

const SCREWS = [
  { className: "top-[2.4cqw] left-[2.4cqw]", turn: "40deg" },
  { className: "top-[2.4cqw] right-[2.4cqw]", turn: "115deg" },
  { className: "bottom-[2.4cqw] left-[2.4cqw]", turn: "80deg" },
  { className: "right-[2.4cqw] bottom-[2.4cqw]", turn: "20deg" },
];

export function Plate({ tilt, children }: { tilt?: string; children: ReactNode }) {
  return (
    <div data-name-plate="" style={{ "--tilt": tilt } as CSSProperties}>
      <div>
        {SCREWS.map((screw) => (
          <span
            key={screw.className}
            aria-hidden="true"
            data-plate-screw=""
            className={screw.className}
            style={{ "--turn": screw.turn } as CSSProperties}
          />
        ))}
        {children}
      </div>
    </div>
  );
}

export function NamePlate() {
  const rows = [
    ["Role", whoAmIData.bio.role],
    ["Based in", introText.city],
    ["Local", introText.location.split("•").pop()?.trim() ?? ""],
    ["Fav. framework", "Next.js"],
  ];

  return (
    <Plate>
      <div className="flex items-center justify-between px-[1cqw]">
        <span className="text-[7.2cqw] leading-none font-heading tracking-display">{authorName}</span>
        <SiteLogo className="h-[9cqw]" />
      </div>
      <dl data-plate-inset="" className="font-mono text-[max(3.35cqw,var(--plate-text,.72rem))] tracking-label">
        {rows.map(([term, detail]) => (
          <div key={term} className="flex justify-between gap-4 py-[2.1cqw] not-first:border-t not-first:border-white/12">
            <dt className="text-white/60">{term}</dt>
            <dd className="text-right">{detail}</dd>
          </div>
        ))}
      </dl>
      <span
        aria-hidden="true"
        className="mt-[4.6cqw] ml-[1cqw] block h-[2.6cqw] w-[24cqw] bg-[repeating-linear-gradient(112deg,var(--plate-soft)_0_.8cqw,transparent_.8cqw_2cqw)] opacity-70"
      />
    </Plate>
  );
}
