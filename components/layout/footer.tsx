import Link from "next/link";
import { authorName, contactInfo, introText } from "@/lib/constants";
import { pageWidth } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { ExternalLink } from "../ui/external-link";
import { CopyrightYear } from "./copyright-year";
import { FOOTER_LINKS } from "./links";
import { LocalTime } from "./local-time";
import { SiteLogo } from "./site-logo";

const footerLink =
  "inline-flex items-center underline-offset-4 hover:text-foreground hover:underline max-[801px]:min-h-11 pointer-coarse:min-h-11";

const Footer = () => {
  return (
    <footer className="border-t bg-background pt-[1.55rem] text-compact text-copy">
      <div className={pageWidth}>
        <div className="flex min-h-11 items-center gap-[1.4rem] font-mono text-[.8rem] tracking-label max-[601px]:gap-[.84rem] max-[601px]:text-[.77rem]">
          <span className="flex items-center gap-[.64rem]">
            <i aria-hidden="true" className="size-[.5rem] shrink-0 rounded-[20%] bg-orange" />
            {introText.location}
          </span>
          <span
            aria-hidden="true"
            className="h-[.72rem] flex-1 bg-[repeating-linear-gradient(90deg,var(--edge-hover)_0_1px,transparent_1px_8px)] opacity-68"
          />
          <LocalTime />
        </div>

        <nav
          aria-label="Footer"
          className="grid grid-cols-2 gap-x-4 gap-y-8 pt-8 pb-10 min-[601px]:grid-cols-3 min-[801px]:grid-cols-[2.1fr_1fr_1fr_1fr] min-[801px]:gap-6 min-[801px]:pt-11 min-[801px]:pb-[3.3rem]"
        >
          <div className="flex flex-col items-start gap-3.25 max-[801px]:col-span-full max-[801px]:gap-y-1">
            <Link href="/" aria-label={`${authorName}, home`} className="py-1 text-foreground">
              <SiteLogo />
            </Link>
            <a href={`mailto:${contactInfo.email}`} className={footerLink}>
              {contactInfo.email}
            </a>
          </div>

          {FOOTER_LINKS.map((list) => (
            <ul key={list.id} className={cn("flex flex-col items-start gap-3.25 max-[801px]:gap-y-0 pointer-coarse:gap-y-0")}>
              {list.links.map((link) => {
                const Anchor = "external" in link ? ExternalLink : Link;

                return (
                  <li key={link.href}>
                    <Anchor href={link.href} className={footerLink}>
                      {link.key}
                    </Anchor>
                  </li>
                );
              })}
            </ul>
          ))}
        </nav>

        <div className="border-t pt-[1.6rem] pb-10 text-[.86rem]">
          &copy; <CopyrightYear buildYear={new Date().getFullYear()} /> {authorName}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
