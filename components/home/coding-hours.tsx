"use client";

import { ClockIcon } from "lucide-react";
import { useCodingHours } from "@/hooks/use-coding-hours";
import { CaseCell } from "./case-cell";

const CodingHours = () => {
  const { total } = useCodingHours();

  return (
    <CaseCell title="Coding hours" icon={ClockIcon}>
      <p className="flex min-h-20 grow items-center text-[clamp(1.6rem,2.5vw,2.15rem)] leading-[1.15] font-heading tracking-heading text-balance">
        {total}
      </p>
    </CaseCell>
  );
};

export default CodingHours;
