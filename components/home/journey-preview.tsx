import { experiences, homeSections } from "@/lib/constants";
import { monoLabel } from "@/lib/styles";
import { cn } from "@/lib/utils";
import Section from "./section";

const JourneyPreview = () => {
  const { title, link } = homeSections.journey;

  return (
    <Section id="journey" title={title} link={{ href: "/journey", label: link }}>
      <ol>
        {experiences.map((item) => (
          <li
            key={item.id}
            className="grid grid-cols-[1fr_auto] items-center gap-[5%] border-t py-[1.65rem] last:pb-0 max-[561px]:flex max-[561px]:flex-col-reverse max-[561px]:items-start max-[561px]:gap-2.5"
          >
            <div>
              <h3 className="text-[clamp(1.15rem,1.55vw,1.5rem)] font-medium tracking-heading">{item.title}</h3>
              <p className="mt-[.38rem] text-[1.02rem]/[1.57] text-copy max-[561px]:text-[.98rem]">{item.organization}</p>
            </div>
            <p className={cn(monoLabel)}>{item.date}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
};

export default JourneyPreview;
