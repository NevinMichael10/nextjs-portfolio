import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import { ABOUTME, whoAmIData } from "@/lib/constants";
import { displayCase, primaryActionStyle, ruledSection, sectionHeading } from "@/lib/styles";
import { cn } from "@/lib/utils";
import CodingHours from "./coding-hours";
import Connect from "./connect";
import FavoriteFramework from "./favorite-framework";
import { LocationCard } from "./location-card";
import StacksCard from "./stacks-card";

const AboutMe = () => {
  return (
    <section
      aria-labelledby="about-title"
      className={cn(ruledSection, "pt-14 pb-[5.4rem] max-[1101px]:pt-12 max-[1101px]:pb-16 max-[801px]:pt-10 max-[801px]:pb-14")}
    >
      <div className="grid grid-cols-[50%_36%] items-center justify-between max-[801px]:grid-cols-1 max-[801px]:gap-8">
        <div>
          <h2 id="about-title" className={sectionHeading}>
            {ABOUTME.aboutMe}
          </h2>
          <p className="mt-[1.4rem] mb-[2.04rem] max-w-[46ch] text-[1.16rem]/copy tracking-[-.019em] text-pretty text-copy max-[561px]:text-[1.06rem]">
            {whoAmIData.bio.description}
          </p>
          <Link href="/about" className={primaryActionStyle}>
            {ABOUTME.knowMore}
            <ArrowRightIcon aria-hidden="true" />
          </Link>
        </div>
        <LocationCard />
      </div>
      <div
        className={cn(
          displayCase,
          "mt-14 grid grid-cols-[2fr_1fr_1fr] max-[1001px]:grid-cols-2 max-[801px]:mt-10 max-[481px]:grid-cols-1",
          "[&>*]:border-dashed [&>*]:border-edge",
          "[&>*:nth-child(n+2)]:border-l max-[1001px]:[&>*:nth-child(2)]:border-l-0 max-[1001px]:[&>*:nth-child(n+2)]:border-t",
          "max-[1001px]:[&>*:first-child]:col-span-full max-[481px]:[&>*]:border-l-0",
          "[&>*:last-child]:col-span-full [&>*:last-child]:border-t [&>*:last-child]:border-l-0",
        )}
      >
        <StacksCard />
        <CodingHours />
        <FavoriteFramework />
        <Connect />
      </div>
    </section>
  );
};

export default AboutMe;
