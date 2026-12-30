import Link from "next/link";
import { ruledSection, sectionHeading } from "@/lib/styles";
import { cn } from "@/lib/utils";

type SectionProps = {
  id: string;
  title: string;
  link?: { href: string; label: string };
  children: React.ReactNode;
};

const Section = ({ id, title, link, children }: SectionProps) => {
  return (
    <section
      aria-labelledby={`${id}-title`}
      className={cn(ruledSection, "pt-14 pb-[5.4rem] max-[1101px]:pt-12 max-[1101px]:pb-16 max-[801px]:pt-10 max-[801px]:pb-14")}
    >
      <div className="mb-8 flex items-center justify-between gap-4 max-[801px]:mb-6">
        <h2 id={`${id}-title`} className={sectionHeading}>
          {title}
        </h2>
        {link && (
          <Link
            href={link.href}
            className="shrink-0 border-b pt-1 text-compact font-emphasis text-copy transition-colors hover:border-orange hover:text-foreground"
          >
            {link.label}
          </Link>
        )}
      </div>
      {children}
    </section>
  );
};

export default Section;
