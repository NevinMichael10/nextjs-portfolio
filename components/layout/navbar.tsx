"use client";

import { ViewTransition } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HEADER_LINKS, isCurrentLink } from "./links";

const Navbar = () => {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary" className="max-[801px]:hidden">
      <ul className="flex items-center gap-[clamp(1rem,2.12vw,2.1rem)]">
        {HEADER_LINKS.map((link) => {
          const isActive = isCurrentLink(link.href, pathname);

          return (
            <li key={link.key}>
              <Link
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className="relative block py-3 text-copy transition-colors hover:text-foreground aria-[current=page]:text-foreground"
              >
                {link.key}
                {isActive && (
                  <ViewTransition name="nav-indicator" share="nav-indicator" default="none">
                    <span aria-hidden="true" className="absolute inset-x-0 bottom-1.25 h-0.5 rounded-sm bg-orange" />
                  </ViewTransition>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default Navbar;
