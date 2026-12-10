import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

type PageTitleProps = {
  title: string;
  description: string;
  animate?: boolean;
};


const PageTitle = (props: PageTitleProps) => {
  const { title, description, animate = true } = props;

  return (
    <div className="mb-16 mt-6 sm:mb-24 sm:mt-12">
      <h1 className={cn("my-4 text-4xl font-bold md:text-5xl", animate && "enter-spring [--enter-x:-30px]")}>
        {title}
      </h1>
      <h2
        className={cn(
          "text-muted-foreground mb-8",
          animate && "enter-spring [--enter-x:-30px] [animation-delay:0.1s]"
        )}
      >
        {description}
      </h2>
      <Separator className="absolute inset-x-0 translate-y-2 sm:translate-y-6" />
    </div>
  );
};

export default PageTitle;
