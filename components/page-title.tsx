import { pageIntro, pageTitle } from "@/lib/styles";

type PageTitleProps = {
  title: string;
  description: string;
  children?: React.ReactNode;
};

const PageTitle = ({ title, description, children }: PageTitleProps) => {
  return (
    <div className="mb-(--page-gap) flex items-end justify-between gap-4 max-[801px]:grid max-[801px]:grid-cols-[minmax(0,1fr)_auto] max-[801px]:items-center max-[801px]:gap-y-[.85rem]">
      <div className="max-[801px]:contents">
        <h1 className={pageTitle}>{title}</h1>
        <p className={`${pageIntro} max-[801px]:col-span-full max-[801px]:row-start-2 max-[801px]:mt-0`}>{description}</p>
      </div>
      {children}
    </div>
  );
};

export default PageTitle;
