"use client";

import type { LucideIcon } from "lucide-react";
import type { PageName, PreviewSubject } from "./page-art";
import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  ArrowUpRightIcon,
  CopyIcon,
  CornerDownLeftIcon,
  LayersIcon,
  SearchIcon,
  ShieldCheckIcon,
  SunMoonIcon,
  WrenchIcon,
  XIcon,
} from "lucide-react";
import { useTheme } from "next-themes";
import { Dialog, DialogClose, DialogContent, DialogTitle } from "@/components/ui/dialog";
import {
  certificates,
  contactInfo,
  projects,
  SITE_NAME,
  SOCIAL_LINKS,
  stackGroups,
  whoAmIData,
} from "@/lib/constants";
import { normalizeSearch, searchScore } from "@/lib/search";
import { JOURNEY_TRACKS } from "@/lib/timeline";
import { cn } from "@/lib/utils";
import { HEADER_LINKS } from "./links";
import { PreviewArt } from "./page-art";

type Command = {
  id: string;
  title: string;
  group: string;
  keywords: string;
  icon: LucideIcon;
  suggested?: boolean;
  preview?: { subject: PreviewSubject; description: string; caption: string };
} & ({ href: string; external?: boolean } | { action: "theme" | "email" });

const PAGE_CAPTIONS: Record<PageName, string> = {
  Home: "NM–01",
  About: whoAmIData.bio.role,
  Projects: `${projects.length} projects`,
  Journey: `${Math.floor(Math.min(...JOURNEY_TRACKS.map((track) => track.start)))} – Present`,
  Certs: `${certificates.length} certificates`,
  Tech: `${stackGroups.reduce((sum, group) => sum + group.menuItems.length, 0)} tools`,
};

const COMMANDS: Command[] = [
  ...HEADER_LINKS.map((link) => ({
    id: `page-${link.key}`,
    title: link.key,
    group: "Pages",
    keywords: link.description,
    icon: link.icon,
    href: link.href,
    suggested: true,
    preview: { subject: { page: link.key }, description: link.description, caption: PAGE_CAPTIONS[link.key] },
  })),
  ...projects.map((project) => ({
    id: `project-${project.slug}`,
    title: project.name,
    group: "Projects",
    keywords: [project.description, ...project.techstack].join(" "),
    icon: LayersIcon,
    href: `/projects/${project.slug}`,
    suggested: true,
    preview: {
      subject: { project },
      description: project.description,
      caption: project.techstack.slice(0, 3).join(" · "),
    },
  })),
  {
    id: "action-theme",
    title: "Switch light and dark theme",
    group: "Actions",
    keywords: "toggle mode appearance color",
    icon: SunMoonIcon,
    action: "theme",
    suggested: true,
  },
  {
    id: "action-email",
    title: "Copy email address",
    group: "Actions",
    keywords: `contact mail ${contactInfo.email}`,
    icon: CopyIcon,
    action: "email",
    suggested: true,
  },
  ...SOCIAL_LINKS.map((link) => ({
    id: `social-${link.title}`,
    title: link.title,
    group: "Social",
    keywords: "social profile connect",
    icon: ArrowUpRightIcon,
    href: link.href,
    external: true,
    suggested: true,
  })),
  ...certificates.map((certificate) => ({
    id: `cert-${certificate.id}`,
    title: certificate.certificateName,
    group: "Certificates",
    keywords: `${certificate.issuer} ${certificate.description}`,
    icon: ShieldCheckIcon,
    href: `/certs#cert-${certificate.id}`,
    preview: {
      subject: { certificate },
      description: certificate.description,
      caption: certificate.issuer,
    },
  })),
  ...stackGroups.flatMap((group) =>
    group.menuItems.map((item) => ({
      id: `tool-${item.name}`,
      title: item.name,
      group: group.name,
      keywords: item.description,
      icon: WrenchIcon,
      href: item.url,
      external: true,
    })),
  ),
];

type CommandMenuProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const CommandMenu = ({ open, onOpenChange }: CommandMenuProps) => {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const [value, setValue] = useState("");
  const [selectedId, setSelectedId] = useState<string>();
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setValue("");
      setSelectedId(undefined);
      setCopyState("idle");
    }
  }

  const query = normalizeSearch(value);
  const matches = useMemo(() => {
    if (!query) return COMMANDS.filter((command) => command.suggested);

    return COMMANDS.map((command) => ({ command, score: searchScore(command, query) }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((entry) => entry.command);
  }, [query]);

  const activeIndex = Math.max(
    0,
    matches.findIndex((command) => command.id === selectedId),
  );
  const active = matches[activeIndex];
  const expanded = matches.some((command) => command.preview);

  const updateSearch = (next: string) => {
    setValue(next);
    setSelectedId(undefined);
    setCopyState("idle");
    if (listRef.current) listRef.current.scrollTop = 0;
  };

  const run = async (command: Command, newTab: boolean) => {
    if ("action" in command) {
      if (command.action === "theme") {
        setTheme(resolvedTheme === "dark" ? "light" : "dark");
        return;
      }
      try {
        await navigator.clipboard.writeText(contactInfo.email);
        setCopyState("copied");
      } catch {
        setCopyState("failed");
      }
      return;
    }

    if (command.external || newTab) window.open(command.href, "_blank", "noopener,noreferrer");
    else router.push(command.href);
    onOpenChange(false);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing) return;

    if (event.key === "Enter" && active) {
      event.preventDefault();
      void run(active, event.metaKey || event.ctrlKey);
      return;
    }

    if (matches.length > 0 && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      const next = (activeIndex + step + matches.length) % matches.length;
      setSelectedId(matches[next]?.id);
      listRef.current?.querySelectorAll("[role=option]")[next]?.scrollIntoView({ block: "nearest" });
    }
  };

  const status = {
    idle: query ? `${matches.length} ${matches.length === 1 ? "result" : "results"}` : SITE_NAME,
    copied: `${contactInfo.email} copied`,
    failed: `Copy failed. The address is ${contactInfo.email}`,
  }[copyState];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        initialFocus={inputRef}
        data-expanded={expanded}
        className={cn(
          "flex h-[min(78dvh,32rem)] w-[min(94vw,36rem)] flex-col overflow-hidden rounded-[19px] p-0 min-[801px]:data-[expanded=true]:w-[min(94vw,52rem)]",
          "motion-safe:min-[801px]:transition-[width] motion-safe:min-[801px]:duration-200 motion-safe:min-[801px]:ease-detent",
          "max-[801px]:h-dvh max-[801px]:max-h-dvh max-[801px]:w-full max-[801px]:rounded-none max-[801px]:border-0",
          "[&_kbd]:min-w-[1.45rem] [&_kbd]:rounded-[5px] [&_kbd]:border [&_kbd]:border-edge [&_kbd]:bg-panel [&_kbd]:px-1.25 [&_kbd]:py-px [&_kbd]:font-mono [&_kbd]:text-[.815rem]/compact [&_kbd]:text-copy",
        )}
      >
        <DialogTitle className="sr-only">Search</DialogTitle>

        <div className="flex min-h-[4.45rem] shrink-0 items-center gap-[.9rem] border-b px-[1.3rem] max-[801px]:min-h-[4.1rem] max-[801px]:px-4">
          <SearchIcon aria-hidden="true" className="size-[1.42rem] shrink-0 text-copy" />
          <input
            ref={inputRef}
            value={value}
            onChange={(event) => updateSearch(event.target.value)}
            onKeyDown={onKeyDown}
            role="combobox"
            aria-expanded="true"
            aria-autocomplete="list"
            aria-controls="command-list"
            aria-activedescendant={active ? `command-${active.id}` : undefined}
            aria-label="Search pages, projects, certificates and tools"
            placeholder="Search pages, projects, tools…"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="go"
            className="min-w-0 flex-1 bg-transparent py-[.92rem] text-[1.17rem] tracking-[-.024em] outline-none placeholder:text-muted-foreground max-[801px]:text-base"
          />
          {value && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => {
                updateSearch("");
                inputRef.current?.focus();
              }}
              className="-mx-2 grid size-10 shrink-0 place-items-center rounded-lg text-muted-foreground hover:text-foreground"
            >
              <XIcon aria-hidden="true" className="size-4" />
            </button>
          )}
          <DialogClose aria-label="Close search" className="flex min-h-10 items-center text-[.93rem]">
            <kbd className="max-[801px]:hidden">Esc</kbd>
            <span className="min-[801px]:hidden">Close</span>
          </DialogClose>
        </div>

        <div className="flex min-h-0 flex-1">
          <div
            ref={listRef}
            id="command-list"
            role="listbox"
            aria-label="Results"
            className="min-w-0 flex-1 scroll-py-2 overflow-y-auto overscroll-contain px-[.66rem] pt-[.58rem] pb-[.9rem] [scrollbar-width:thin]"
          >
            {matches.map((command, index) => {
              const Icon = command.icon;
              const heading = query ? index === 0 && "Results" : matches[index - 1]?.group !== command.group && command.group;

              return (
                <div key={command.id} role="presentation" className="group/row">
                  {heading && (
                    <span
                      aria-hidden="true"
                      className="block px-[.77rem] pt-[.95rem] pb-[.48rem] text-[.85rem] font-[520] text-muted-foreground group-first/row:pt-[.36rem]"
                    >
                      {heading}
                    </span>
                  )}
                  <button
                    type="button"
                    role="option"
                    tabIndex={-1}
                    id={`command-${command.id}`}
                    aria-selected={index === activeIndex}
                    aria-label={`${command.title}, ${command.group}`}
                    onPointerMove={(event) => {
                      if (event.pointerType === "mouse" && (event.movementX || event.movementY)) setSelectedId(command.id);
                    }}
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={(event) => void run(command, event.metaKey || event.ctrlKey)}
                    className={cn(
                      "group relative flex min-h-[2.84rem] w-full items-center gap-[.84rem] rounded-control px-[.8rem] text-left aria-selected:bg-muted max-[801px]:min-h-13",
                      "aria-selected:before:absolute aria-selected:before:left-0 aria-selected:before:h-[1.1rem] aria-selected:before:w-0.75 aria-selected:before:rounded-sm aria-selected:before:bg-orange",
                    )}
                  >
                    <Icon
                      aria-hidden="true"
                      className="size-[1.16rem] shrink-0 stroke-[1.7] text-copy group-aria-selected:text-signal-ink"
                    />
                    <span className="min-w-0 flex-1 truncate text-[.99rem] font-[475]">{command.title}</span>
                    {query && (
                      <small className="max-w-[38%] truncate font-mono text-[.805rem] text-muted-foreground">
                        {command.group}
                      </small>
                    )}
                  </button>
                </div>
              );
            })}

            {matches.length === 0 && (
              <div className="flex h-full flex-col items-center justify-center gap-2 text-center text-muted-foreground">
                <SearchIcon aria-hidden="true" />
                <strong className="text-lg font-medium text-foreground">No results</strong>
                <p>Try a page name, a project or a technology.</p>
              </div>
            )}
          </div>

          <CommandPreview active={active} />
        </div>

        <div className="flex min-h-[3.33rem] shrink-0 items-center gap-[.95rem] border-t px-[1.22rem] pb-[env(safe-area-inset-bottom)] text-[.84rem] text-copy">
          <output aria-live="polite" className="font-[510]">
            {status}
          </output>
          {active && (
            <div className="ml-auto hidden items-center gap-4 min-[801px]:flex [&_kbd]:grid [&_kbd]:aspect-square [&_kbd]:place-items-center [&_span]:flex [&_span]:items-center [&_span]:gap-1 [&_svg]:size-3">
              <span>
                <kbd>
                  <ArrowUpIcon aria-label="Up arrow" />
                </kbd>
                <kbd>
                  <ArrowDownIcon aria-label="Down arrow" />
                </kbd>
                Move
              </span>
              <span>
                <kbd>
                  <CornerDownLeftIcon aria-label="Enter" />
                </kbd>
                {"action" in active ? "Run" : "Open"}
              </span>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

function CommandPreview({ active }: { active?: Command }) {
  const preview = active?.preview;

  return (
    <div
      aria-hidden="true"
      data-testid="command-preview"
      className={cn(
        "flex min-w-0 flex-col bg-surface max-[801px]:hidden",
        "motion-safe:[transition:width_180ms_var(--ease-detent),opacity_140ms,visibility_180ms]",
        "[&>div]:w-[min(40.42vw,22.36rem)] [&>div]:shrink-0",
        preview ? "w-[43%] overflow-x-hidden overflow-y-auto border-l" : "invisible w-0 overflow-hidden opacity-0",
      )}
    >
      {preview && (
        <>
          <div
            key={active.id}
            className={cn(
              "relative isolate grid min-h-38 flex-1 place-items-center [container-type:size]",
              "before:dot-grid before:absolute before:inset-0 before:-z-1 before:mask-b-from-55% before:opacity-15",
              "motion-safe:animate-[rise_230ms_var(--ease-detent)]",
            )}
          >
            <PreviewArt subject={preview.subject} />
          </div>
          <div className="px-[1.4rem] pt-[.4rem] pb-[1.3rem]">
            <p className="truncate font-mono text-[.82rem] text-muted-foreground">{preview.caption}</p>
            <p className="mt-[.4rem] line-clamp-2 text-[1.36rem] leading-heading font-heading tracking-heading">
              {active.title}
            </p>
            <p className="mt-[.5rem] line-clamp-3 text-[.98rem]/[1.48] text-copy">{preview.description}</p>
          </div>
        </>
      )}
    </div>
  );
}

export default CommandMenu;
