"use client"
import { BlurImage } from "@/components/ui/blur-image";
import { contactInfo, techTags } from "@/lib/constants";
import { motion, useAnimate, useInView } from "motion/react";
import { useEffect, useRef } from "react";

const variants = {
  initial: {
    y: 40,
    opacity: 0,
  },
  animate: {
    y: 0,
    opacity: 1,
  },
};

const GetInTouch = () => {
  const [scope, animate] = useAnimate();
  const cardsRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardsRef, { once: true, margin: "-100px" });
  // Separate, non-"once" visibility flag used only to pause the infinite loop while the card is off-screen.
  const isOnScreen = useInView(cardsRef);
  const controlsRef = useRef<ReturnType<typeof animate> | null>(null);

  useEffect(() => {
    if (!isInView) return;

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
  }, [animate, isInView]);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    if (isOnScreen) controls.play();
    else controls.pause();
  }, [isOnScreen]);

  return (
    <motion.div
      className="shadow-feature-card relative rounded-xl p-1 backdrop-blur-lg"
      initial="initial"
      animate={isInView ? "animate" : "initial"}
      variants={variants}
      ref={cardsRef}
      transition={{
        duration: 0.5,
      }}
    >
      <div className="flex flex-col gap-6 rounded-[11px] p-4 lg:p-6">
        <div className="flex gap-12 max-md:flex-col">
          <div className="relative size-64 max-md:mx-auto" ref={scope}>
            <BlurImage
              src={techTags.imagePath}
              width={112}
              height={112}
              className="absolute left-1/2 top-1/2 size-20 -translate-x-1/2 -translate-y-1/2 rounded-[20px]"
              alt="Nevin Michael logo"
              lazy={false}
              priority={false}
              loading="lazy"
            />
            <div
              id="next-js"
              className="bg-linear-to-b absolute bottom-12 left-14 rounded-3xl border from-zinc-50 to-zinc-100 px-2 py-1.5 text-xs opacity-40 dark:from-zinc-800 dark:to-zinc-900"
            >
              {techTags.label}
            </div>
            <div
              id="react-js"
              className="bg-linear-to-b absolute left-2 top-20 rounded-3xl border from-zinc-50 to-zinc-100 px-2 py-1.5 text-xs opacity-40 dark:from-zinc-800 dark:to-zinc-900"
            >
              {techTags.label2}
            </div>
            <div
              id="typescript"
              className="bg-linear-to-b absolute bottom-20 right-1 rounded-3xl border from-zinc-50 to-zinc-100 px-2 py-1.5 text-xs opacity-40 dark:from-zinc-800 dark:to-zinc-900"
            >
              {techTags.label3}
            </div>
            <div
              id="javascript"
              className="bg-linear-to-b absolute right-8 top-10 rounded-3xl border from-zinc-50 to-zinc-100 px-2 py-1.5 text-xs opacity-40 dark:from-zinc-800 dark:to-zinc-900"
            >
              {techTags.label4}
            </div>

            <div id="pointer" className="absolute left-0 top-0">
              <svg
                width="16.8"
                height="18.2"
                viewBox="0 0 12 13"
                className="fill-red-500"
                stroke="white"
                strokeWidth="1"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 5.50676L0 0L2.83818 13L6.30623 7.86537L12 5.50676V5.50676Z"
                />
              </svg>
              <span className="relative left-4 rounded-3xl bg-red-500 px-2 py-0.5 text-xs text-white">
                {techTags.author}
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-center px-4">
            <p className="bg-linear-to-r mb-2 from-black to-black/70 bg-clip-text text-3xl font-semibold text-transparent dark:from-zinc-100 dark:to-zinc-400">
              {contactInfo.promptHeading}
            </p>
            <p className="text-zinc-800 dark:text-zinc-300">
              {contactInfo.promptText}
            </p>
            <div className="my-8">
              <a
                href={`mailto:${contactInfo.email}`}
                className="bg-email-button rounded-full px-4 py-2 text-sm text-white"
              >
                {contactInfo.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default GetInTouch