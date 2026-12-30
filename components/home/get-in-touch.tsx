"use client";

import { useEffect, useRef } from "react";
import { useAnimate, useInView, useReducedMotion } from "motion/react";
import { MailIcon } from "lucide-react";
import { SiteLogo } from "@/components/layout/site-logo";
import { contactInfo, techTags } from "@/lib/constants";
import { primaryActionStyle, ruledSection, sectionHeading } from "@/lib/styles";
import { cn } from "@/lib/utils";

const TAGS = [
  { id: "next-js", label: techTags.label, className: "bottom-12 left-14" },
  { id: "react-js", label: techTags.label2, className: "top-20 left-2" },
  { id: "typescript", label: techTags.label3, className: "right-1 bottom-20" },
  { id: "javascript", label: techTags.label4, className: "top-10 right-8" },
];

const GetInTouch = () => {
  const [scope, animate] = useAnimate();
  const reducedMotion = useReducedMotion();
  const cardsRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardsRef, { once: true, margin: "-100px" });
  // Separate, non-"once" visibility flag used only to pause the infinite loop while the card is off-screen.
  const isOnScreen = useInView(cardsRef);
  const controlsRef = useRef<ReturnType<typeof animate> | null>(null);

  useEffect(() => {
    if (!isInView || reducedMotion) return;

    const controls = animate(
      [
        ["#pointer", { x: 200, y: 60 }, { duration: 0 }],
        ["#javascript", { opacity: 1 }, { duration: 0.3 }],
        ["#pointer", { x: 50, y: 102 }, { at: "+0.5", duration: 0.5, ease: "easeInOut" }],
        ["#javascript", { opacity: 0.4 }, { at: "-0.3", duration: 0.1 }],
        ["#react-js", { opacity: 1 }, { duration: 0.3 }],
        ["#pointer", { x: 224, y: 170 }, { at: "+0.5", duration: 0.5, ease: "easeInOut" }],
        ["#react-js", { opacity: 0.4 }, { at: "-0.3", duration: 0.1 }],
        ["#typescript", { opacity: 1 }, { duration: 0.3 }],
        ["#pointer", { x: 88, y: 198 }, { at: "+0.5", duration: 0.5, ease: "easeInOut" }],
        ["#typescript", { opacity: 0.4 }, { at: "-0.3", duration: 0.1 }],
        ["#next-js", { opacity: 1 }, { duration: 0.3 }],
        ["#pointer", { x: 200, y: 60 }, { at: "+0.5", duration: 0.5, ease: "easeInOut" }],
        ["#next-js", { opacity: 0.4 }, { at: "-0.3", duration: 0.1 }],
      ],
      {
        repeat: Infinity,
      }
    );
    controlsRef.current = controls;

    return () => {
      controls.stop();
      controlsRef.current = null;
    };
  }, [animate, isInView, reducedMotion]);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    if (isOnScreen) controls.play();
    else controls.pause();
  }, [isOnScreen]);

  return (
    <section
      ref={cardsRef}
      aria-labelledby="contact-title"
      className={cn(
        ruledSection,
        "grid grid-cols-[50%_40%] items-center justify-between py-14 max-[801px]:grid-cols-1 max-[801px]:gap-6 max-[801px]:py-10",
      )}
    >
      <div>
        <h2 id="contact-title" className={sectionHeading}>
          {contactInfo.promptHeading}
        </h2>
        <p className="mt-[1.1rem] mb-[1.8rem] text-[1.16rem]/copy text-copy max-[561px]:text-[1.06rem]">
          {contactInfo.promptText}
        </p>
        <a href={`mailto:${contactInfo.email}`} className={primaryActionStyle}>
          <MailIcon aria-hidden="true" />
          {contactInfo.email}
        </a>
      </div>

      <div
        aria-hidden="true"
        className="relative isolate grid place-items-center before:dot-grid before:absolute before:inset-0 before:-z-1 before:mask-[radial-gradient(ellipse,black_50%,transparent_78%)] before:opacity-20"
      >
        <div ref={scope} className="relative size-64 select-none">
          <div className="absolute top-1/2 left-1/2 grid size-20 -translate-1/2 place-items-center rounded-[20px] bg-foreground text-background shadow-float">
            <SiteLogo className="h-10" />
          </div>
          {TAGS.map((tag) => (
            <div
              key={tag.id}
              id={tag.id}
              className={cn("absolute rounded-lg border border-edge bg-panel px-2.5 py-1.5 font-mono text-xs opacity-40", tag.className)}
            >
              {tag.label}
            </div>
          ))}

          <div id="pointer" className="absolute top-0 left-0" style={{ transform: "translate(200px, 60px)" }}>
            <svg width="16.8" height="18.2" viewBox="0 0 12 13" className="fill-orange stroke-background" strokeWidth="1">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 5.50676L0 0L2.83818 13L6.30623 7.86537L12 5.50676V5.50676Z"
              />
            </svg>
            <span className="relative left-4 rounded-md bg-orange px-2 py-0.5 text-xs font-medium text-[#1d0a03]">
              {techTags.author}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GetInTouch;
