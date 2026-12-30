import type { LucideIcon } from "lucide-react";
import type { PageName } from "./page-art";
import { CircleUserIcon, HouseIcon, LaptopMinimalIcon, LayersIcon, RouteIcon, ShieldCheckIcon } from "lucide-react";
import {
  aboutPage,
  certPage,
  homePage,
  journeyPage,
  projectPage,
  SOCIAL_LINKS,
  techPage,
} from "@/lib/constants";

type HeaderLink = {
  href: string;
  key: PageName;
  icon: LucideIcon;
  description: string;
};

export const HEADER_LINKS: readonly HeaderLink[] = [
  { icon: HouseIcon, href: "/", key: "Home", description: homePage.metaDesc },
  { icon: CircleUserIcon, href: "/about", key: "About", description: aboutPage.description },
  { icon: LayersIcon, href: "/projects", key: "Projects", description: projectPage.description },
  { icon: RouteIcon, href: "/journey", key: "Journey", description: journeyPage.description },
  { icon: ShieldCheckIcon, href: "/certs", key: "Certs", description: certPage.description },
  { icon: LaptopMinimalIcon, href: "/tech", key: "Tech", description: techPage.description },
];

export function isCurrentLink(href: string, pathname: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export const FOOTER_LINKS = [
  {
    id: 1,
    links: [
      { href: "/", key: "Home" },
      { href: "/about", key: "About" },
      { href: "/projects", key: "Projects" },
    ],
  },
  {
    id: 2,
    links: [
      { href: "/journey", key: "Journey" },
      { href: "/certs", key: "Certs" },
      { href: "/tech", key: "Tech" },
    ],
  },
  {
    id: 3,
    links: SOCIAL_LINKS.map((link) => ({
      href: link.href,
      key: link.title,
      external: true,
    })),
  },
];
