import { sectionHeading, splitSection } from "@/lib/styles";

type JourneyListProps = {
  title: string;
  items: {
    id: number;
    title: string;
    place: string;
    period: string;
    details?: string[];
  }[];
};

const JourneyList = ({ title, items }: JourneyListProps) => {
  return (
    <section className={splitSection}>
      <h2 className={sectionHeading}>{title}</h2>
      <ol>
        {items.map((item) => (
          <li
            key={item.id}
            className="grid grid-cols-[1fr_auto] items-baseline gap-x-8 not-first:mt-[1.65rem] not-first:border-t not-first:pt-[1.65rem] max-[561px]:grid-cols-1"
          >
            <h3 className="text-[clamp(1.15rem,1.55vw,1.4rem)] leading-heading font-medium tracking-heading">{item.title}</h3>
            <p className="font-mono text-[.84rem] tracking-label text-muted-foreground max-[561px]:row-start-1 max-[561px]:mb-1.5">
              {item.period}
            </p>
            <p className="col-span-full mt-[.45rem] text-[1.02rem]/[1.57] font-medium text-pretty text-copy">{item.place}</p>
            {item.details?.map((detail) => (
              <p key={detail} className="col-span-full mt-[.6rem] max-w-[62ch] text-[1.02rem]/[1.62] text-pretty text-copy">
                {detail}
              </p>
            ))}
          </li>
        ))}
      </ol>
    </section>
  );
};

export default JourneyList;
