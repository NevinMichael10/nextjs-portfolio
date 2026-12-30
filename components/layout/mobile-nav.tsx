"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Drawer } from "@base-ui/react/drawer";
import { SearchIcon, XIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { SOCIAL_LINKS, THEMES } from "@/lib/constants";
import { iconButton } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { HEADER_LINKS, isCurrentLink } from "./links";
import { ExternalLink } from "../ui/external-link";

type MobileNavProps = {
  onSearch: () => void;
};

const MobileNav = ({ onSearch }: MobileNavProps) => {
  const [open, setOpen] = useState(false);
  const searchNext = useRef(false);
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(width >= 801px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, [open]);

  return (
    <Drawer.Root
      open={open}
      onOpenChange={setOpen}
      onOpenChangeComplete={(isOpen) => {
        if (!isOpen && searchNext.current) {
          searchNext.current = false;
          onSearch();
        }
      }}
      swipeDirection="down"
    >
      <Drawer.Trigger aria-label="Open menu" className={cn(iconButton, "size-11 min-[801px]:hidden")}>
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round">
          <path d="M3 7h18M3 16h18" />
        </svg>
      </Drawer.Trigger>

      <Drawer.Portal>
        <Drawer.Backdrop className="fixed inset-0 z-50 bg-[#111115] opacity-[calc(.4*(1-var(--drawer-swipe-progress)))] transition-opacity duration-(--sheet) ease-detent data-ending-style:opacity-0 data-starting-style:opacity-0 data-swiping:duration-0" />
        <Drawer.Viewport className="fixed inset-0 z-50 flex items-end justify-center">
          <Drawer.Popup
            className={cn(
              "max-h-[94dvh] w-[min(100%,36rem)] overflow-y-auto overscroll-contain rounded-t-3xl border border-b-0 border-edge bg-background outline-none",
              "px-[1.15rem] pb-[max(1.05rem,env(safe-area-inset-bottom))] text-foreground shadow-modal",
              "[transform:translateY(var(--drawer-swipe-movement-y))] transition-transform duration-(--sheet) ease-detent data-swiping:duration-0 data-swiping:select-none",
              "data-ending-style:[transform:translateY(100%)] data-starting-style:[transform:translateY(100%)]",
            )}
          >
            <Drawer.Title className="sr-only">Menu</Drawer.Title>
            <div aria-hidden="true" className="grid h-[2.1rem] place-items-center">
              <div className="h-1.25 w-[2.6rem] rounded-sm bg-edge-hover" />
            </div>

            <Drawer.Content>
              <div className="flex items-center gap-[.55rem]">
                <button
                  type="button"
                  className="flex min-h-[2.85rem] min-w-0 flex-1 items-center gap-[.68rem] rounded-xl border border-rim bg-muted px-[.92rem] text-[.98rem] text-copy"
                  onClick={() => {
                    searchNext.current = true;
                    setOpen(false);
                  }}
                >
                  <SearchIcon aria-hidden="true" className="size-[1.2rem] shrink-0 stroke-[1.7]" />
                  Search
                </button>
                <Drawer.Close aria-label="Close menu" className={cn(iconButton, "size-11 rounded-full bg-muted")}>
                  <XIcon aria-hidden="true" />
                </Drawer.Close>
              </div>

              <nav aria-label="Primary" className="my-4">
                <ul className="grid gap-px [@media(width>=560px)_and_(height<=500px)]:grid-cols-2">
                  {HEADER_LINKS.map((link) => {
                    const Icon = link.icon;

                    return (
                      <li key={link.key}>
                        <Link
                          href={link.href}
                          aria-current={isCurrentLink(link.href, pathname) ? "page" : undefined}
                          onClick={() => setOpen(false)}
                          className={cn(
                            "group relative flex min-h-[clamp(2.75rem,6.6dvh,3.6rem)] items-center gap-4 rounded-[11px] px-4 active:bg-muted aria-[current=page]:bg-muted",
                            "aria-[current=page]:before:absolute aria-[current=page]:before:left-0 aria-[current=page]:before:h-[1.4rem] aria-[current=page]:before:w-0.75 aria-[current=page]:before:rounded-sm aria-[current=page]:before:bg-orange",
                          )}
                        >
                          <Icon
                            aria-hidden="true"
                            className="size-[1.3rem] stroke-[1.7] text-copy group-aria-[current=page]:text-signal-ink"
                          />
                          <span className="text-[1.1rem] font-[535] tracking-tight">{link.key}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="flex items-center justify-between gap-2 border-t pt-[.95rem]">
                <fieldset aria-label="Theme" className="flex gap-0.5 rounded-[11px] border border-rim bg-muted p-0.75">
                  {THEMES.map(({ value, label, icon }) => (
                    <button
                      key={value}
                      type="button"
                      aria-label={label}
                      aria-pressed={theme === value}
                      onClick={() => setTheme(value)}
                      className="grid h-11 w-12 place-items-center rounded-lg text-muted-foreground transition-colors aria-pressed:bg-panel aria-pressed:text-signal-ink aria-pressed:shadow-key [&_svg]:size-[1.15rem] [&_svg]:stroke-[1.7]"
                    >
                      {icon}
                    </button>
                  ))}
                </fieldset>
                <div className="flex items-center text-copy">
                  {SOCIAL_LINKS.map(({ href, title, icon: Icon }) => (
                    <ExternalLink
                      key={href}
                      href={href}
                      aria-label={title}
                      className="grid size-11 place-items-center max-[361px]:w-9 [&_svg]:size-[1.2rem]"
                    >
                      <Icon aria-hidden="true" />
                    </ExternalLink>
                  ))}
                </div>
              </div>
            </Drawer.Content>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  );
};

export default MobileNav;
