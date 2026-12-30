import { cn } from "@/lib/utils";

export function SiteLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 561 730" aria-hidden="true" fill="currentColor" className={cn("h-8 w-auto", className)}>
      <path d="m554.7 721.835-469-502.5v480.17H5.3V7.165l469 502.5V29.505h80.4Z" />
    </svg>
  );
}
