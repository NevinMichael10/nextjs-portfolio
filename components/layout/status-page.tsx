import GoToHomepage from "@/components/home/go-to-homepage";
import { displayCase, pageIntro, pageTitle, pageWidth, stripe } from "@/lib/styles";
import { cn } from "@/lib/utils";

type StatusPageProps = {
  title: string;
  description: string;
  readout: string;
};

const StatusPage = ({ title, description, readout }: StatusPageProps) => {
  return (
    <div
      className={cn(
        pageWidth,
        "grid grid-cols-[52%_1fr] items-center gap-[4%] py-[clamp(3rem,9vw,8.5rem)] max-[801px]:grid-cols-1 max-[801px]:gap-10",
      )}
    >
      <div>
        <h1 className={pageTitle}>{title}</h1>
        <p className={cn(pageIntro, "mb-8")}>{description}</p>
        <GoToHomepage />
      </div>
      <div aria-hidden="true" className={cn(displayCase, stripe, "grid aspect-[1.7] place-items-center")}>
        <span className="font-mono text-[clamp(3.6rem,10vw,8rem)] leading-none font-medium tracking-display text-foreground/85">
          {readout}
        </span>
        <span className="absolute inset-x-[1.3rem] bottom-[1.2rem] h-3 bg-[repeating-linear-gradient(90deg,var(--edge-hover)_0_1px,transparent_1px_8px)] opacity-68" />
      </div>
    </div>
  );
};

export default StatusPage;
