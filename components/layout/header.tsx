"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { SearchIcon } from "lucide-react";
import { useClientValue } from "@/hooks/use-client-value";
import { SITE_NAME } from "@/lib/constants";
import { iconButton, pageWidth } from "@/lib/styles";
import { cn } from "@/lib/utils";
import MobileNav from "./mobile-nav";
import Navbar from "./navbar";
import { SiteLogo } from "./site-logo";
import { ThemeSwitcher } from "./theme-switcher";

const loadCommandMenu = () => import("./command-menu");
const CommandMenu = dynamic(loadCommandMenu, { ssr: false });

const getIsApple = () => /Mac|iPhone|iPad/.test(navigator.platform);

const Header = () => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchUsed, setSearchUsed] = useState(false);
  const shortcut = useClientValue(getIsApple, false) ? "⌘ K" : "Ctrl K";

  const openSearch = () => {
    setSearchUsed(true);
    setSearchOpen(true);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.repeat || event.altKey || event.shiftKey) return;
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== "k") return;

      event.preventDefault();
      setSearchUsed(true);
      setSearchOpen((open) => !open);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-30 h-(--bar) shrink-0 border-b bg-background/92 backdrop-blur-[18px] motion-safe:[view-transition-name:masthead]">
      <div
        className={cn(
          pageWidth,
          "flex h-full items-center gap-[clamp(1.4rem,4.5vw,4.8rem)] text-compact font-emphasis tracking-[-.022em] whitespace-nowrap",
        )}
      >
        <Link href="/" aria-label={`${SITE_NAME}, home`} className="block shrink-0 py-2">
          <SiteLogo />
        </Link>

        <Navbar />

        <div className="ml-auto flex items-center gap-1.25">
          <button
            type="button"
            aria-haspopup="dialog"
            aria-keyshortcuts="Meta+K Control+K"
            onPointerEnter={() => void loadCommandMenu()}
            onFocus={() => void loadCommandMenu()}
            onClick={openSearch}
            className={cn(iconButton, "gap-[.52rem] max-[801px]:size-11 min-[1100px]:w-auto min-[1100px]:px-[.6rem]")}
          >
            <SearchIcon aria-hidden="true" />
            <span className="sr-only">Search</span>
            <kbd className="hidden rounded-[5px] border px-1.25 font-mono text-[.79rem]/[1.6] font-book text-muted-foreground min-[1100px]:block">
              {shortcut}
            </kbd>
          </button>
          <ThemeSwitcher className="max-[801px]:hidden" />
          <MobileNav onSearch={openSearch} />
        </div>
      </div>

      {searchUsed && <CommandMenu open={searchOpen} onOpenChange={setSearchOpen} />}
    </header>
  );
};

export default Header;
