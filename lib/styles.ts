import { cn } from "@/lib/utils";

export const pageWidth =
  "mx-auto w-[min(84%,1180px)] max-[1101px]:w-[89%] max-[921px]:w-[91%] max-[561px]:w-[89.5%]";

export const titleDot =
  "after:ml-[.063em] after:inline-block after:size-[.117em] after:rounded-[20%] after:bg-orange after:content-['']";

export const pageTitle = cn(
  "-ml-[.056em] text-[clamp(3.6rem,6.2vw,5.6rem)] leading-display font-heading tracking-display text-balance wrap-anywhere max-[801px]:text-[clamp(2.65rem,12vw,4.35rem)]",
  titleDot,
);

export const pageIntro = "mt-4 max-w-[44em] text-[clamp(1.05rem,1.42vw,1.25rem)] text-pretty text-copy";

export const sectionHeading =
  "text-[clamp(1.7rem,2.45vw,2.35rem)] leading-heading font-heading tracking-heading text-balance max-[561px]:text-[1.58rem]";

export const ruledSection =
  "relative border-t before:absolute before:-top-1 before:left-0 before:h-2 before:border-l before:border-foreground/36";

export const splitSection = cn(
  ruledSection,
  "grid grid-cols-[38%_1fr] py-[clamp(2.8rem,5.2vw,4.6rem)] max-[1001px]:grid-cols-[33%_1fr] max-[801px]:block max-[801px]:[&>h2]:mb-[1.3rem]",
);

export const displayCase = cn(
  "relative isolate overflow-hidden rounded-[18px] border border-edge",
  "[--paper:color-mix(in_srgb,var(--card)_73%,var(--background))]",
  "bg-[radial-gradient(circle,var(--rim)_.85px,transparent_1px),linear-gradient(165deg,var(--paper),var(--card))] bg-size-[16px_16px,auto] [background-position:center_2px,0_0]",
);

export const stripe =
  "after:pointer-events-none after:absolute after:top-[1.2rem] after:left-[1.3rem] after:h-1.5 after:w-10 after:bg-(image:--stripe) after:content-['']";

const actionLayout = cn(
  "inline-flex items-center justify-center rounded-control border font-medium tracking-label whitespace-nowrap",
  "transition-[background-color,border-color,color,transform] duration-(--control) motion-safe:active:translate-y-px",
  "[&>svg]:h-[1.2rem] [&>svg]:w-[1.12rem] [&>svg]:shrink-0 [&>svg]:stroke-[1.7]",
);
const actionSize =
  "min-h-12 gap-[.58rem] px-[1.24rem] text-[.974rem] max-[921px]:px-3.75 max-[921px]:text-[.92rem] max-[376px]:gap-1.5 max-[376px]:px-3 max-[376px]:text-[.87rem]";
const actionOutline =
  "border-border bg-panel hover:border-edge-hover hover:bg-[color-mix(in_srgb,var(--panel)_60%,var(--muted))]";

export const actionStyle = cn(actionLayout, actionSize, actionOutline);
export const primaryActionStyle = cn(
  actionLayout,
  actionSize,
  "border-transparent bg-foreground text-background shadow-[inset_0_1px_0_#ffffff26] hover:bg-[color-mix(in_srgb,var(--foreground)_89%,var(--background))] dark:shadow-none",
);
export const collectionAction = cn(
  actionLayout,
  actionOutline,
  "min-h-[2.6rem] gap-[.55rem] px-4 text-compact max-[801px]:min-h-11",
);

export const iconButton = cn(
  "flex size-10 shrink-0 items-center justify-center rounded-lg transition-colors hover:bg-muted aria-expanded:bg-muted",
  "[&>svg]:size-[1.2rem] [&>svg]:stroke-[1.7]",
);

export const groupUnderline =
  "decoration-orange decoration-1 underline-offset-5 group-hover:underline group-focus-visible:underline";

export const monoLabel = "font-mono text-[.84rem] leading-normal tracking-label text-muted-foreground";
