"use client";

import Marquee from "react-fast-marquee";
import { useReducedMotion } from "motion/react";
import { ZapIcon } from "lucide-react";
import { STACK_ICONS } from "@/components/tech/stack-icons";
import { CaseCell } from "./case-cell";

const ROWS = [
  { direction: "left", items: STACK_ICONS.slice(0, 11) },
  { direction: "right", items: STACK_ICONS.slice(11) },
] as const;

const StacksCard = () => {
  const prefersReducedMotion = useReducedMotion() ?? false;

  return (
    <CaseCell title="Stacks" icon={ZapIcon}>
      <p className="sr-only">{STACK_ICONS.map((item) => item.name).join(", ")}</p>
      <div aria-hidden="true" className="-mx-1 space-y-5 mask-[linear-gradient(90deg,transparent,black_7%_93%,transparent)]">
        {ROWS.map((row) => (
          <Marquee key={row.direction} play={!prefersReducedMotion} pauseOnHover speed={25} direction={row.direction}>
            {row.items.map(({ name, icon: Icon }) => (
              <Icon key={name} title="" className="mr-7 size-8" />
            ))}
          </Marquee>
        ))}
      </div>
    </CaseCell>
  );
};

export default StacksCard;
