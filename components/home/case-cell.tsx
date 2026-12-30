import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type CaseCellProps = {
  title: string;
  icon: LucideIcon;
  className?: string;
  children: React.ReactNode;
};

export function CaseCell({ title, icon: Icon, className, children }: CaseCellProps) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-5 p-[clamp(1.15rem,2vw,1.8rem)]", className)}>
      <h3 className="flex items-center gap-2 text-compact text-copy">
        <Icon aria-hidden="true" className="size-4 stroke-[1.8] text-signal-ink" />
        {title}
      </h3>
      {children}
    </div>
  );
}
