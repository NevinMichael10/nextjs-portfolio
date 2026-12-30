import type { TechItem } from "@/types/tech-item";
import Image from "next/image";
import { ExternalLink } from "@/components/ui/external-link";
import { groupUnderline, sectionHeading, splitSection } from "@/lib/styles";
import { cn } from "@/lib/utils";

type MenuGroup = {
  id: string;
  name: string;
  menuItems: TechItem[];
};

type ItemGridProps = {
  stackGroups: MenuGroup[];
};

const ItemGrid = ({ stackGroups }: ItemGridProps) => {
  return (
    <>
      {stackGroups.map((group) => (
        <section key={group.id} aria-labelledby={`tools-${group.id}`} className={cn(splitSection, "py-[clamp(2.2rem,3.6vw,3.6rem)]")}>
          <h2 id={`tools-${group.id}`} className={sectionHeading}>
            {group.name}
          </h2>
          <ul className="-my-[1.14rem] grid grid-cols-2 gap-x-[6%] max-[561px]:grid-cols-1 max-[801px]:my-0 [&>li:nth-child(n+3)]:border-t max-[561px]:[&>li+li]:border-t">
            {group.menuItems.map((item) => (
              <li key={item.name}>
                <ExternalLink href={item.url} className="group flex h-full items-center gap-[1.12rem] py-[1.14rem]">
                  <Image
                    src={item.imagePath}
                    alt=""
                    width={72}
                    height={72}
                    sizes="36px"
                    className="size-9 shrink-0 object-contain"
                  />
                  <span className="min-w-0">
                    <strong className={cn("block text-[1.075rem]/[1.33] font-[560] tracking-[-.026em]", groupUnderline)}>
                      {item.name}
                    </strong>
                    <span className="mt-[.2rem] block text-[.925rem]/[1.35] tracking-control text-muted-foreground">
                      {item.description}
                    </span>
                  </span>
                </ExternalLink>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
};

export default ItemGrid;
