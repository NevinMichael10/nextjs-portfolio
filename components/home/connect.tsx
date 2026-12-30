import { ArrowUpRightIcon, LinkIcon } from "lucide-react";
import { ExternalLink } from "@/components/ui/external-link";
import { SOCIAL_LINKS } from "@/lib/constants";
import { groupUnderline } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { CaseCell } from "./case-cell";

const Connect = () => {
  return (
    <CaseCell title="Connect" icon={LinkIcon} className="gap-3">
      <ul className="grid grid-cols-4 gap-x-6 max-[801px]:grid-cols-2 max-[381px]:grid-cols-1">
        {SOCIAL_LINKS.map(({ href, title, icon: Icon }) => (
          <li key={href}>
            <ExternalLink href={href} className="group flex min-h-11 items-center gap-3 font-medium">
              <Icon aria-hidden="true" className="size-4.5 shrink-0 text-copy group-hover:text-foreground" />
              <span className={groupUnderline}>{title}</span>
              <ArrowUpRightIcon
                aria-hidden="true"
                className={cn("ml-auto size-4 text-muted-foreground group-hover:text-signal-ink")}
              />
            </ExternalLink>
          </li>
        ))}
      </ul>
    </CaseCell>
  );
};

export default Connect;
