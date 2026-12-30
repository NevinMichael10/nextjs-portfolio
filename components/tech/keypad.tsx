"use client";

import { useState } from "react";
import { STACK_ICONS } from "./stack-icons";

const Keypad = () => {
  const [index, setIndex] = useState(() => STACK_ICONS.findIndex((item) => item.name === "Next.js"));
  const pad = (value: number) => String(value).padStart(2, "0");

  return (
    <section aria-label="Technologies I work with" data-keypad="" className="pb-6">
      <div>
        <div data-keypad-screen="" className="font-mono">
          <span aria-hidden="true" className="size-2.5 shrink-0 rounded-[20%] bg-orange" />
          <output className="text-[clamp(1rem,2.2vw,1.35rem)] tracking-label">{STACK_ICONS[index].name}</output>
          <span aria-hidden="true" className="ml-auto text-[.88rem] text-white/65">
            {pad(index + 1)} / {pad(STACK_ICONS.length)}
          </span>
        </div>
        <div data-keypad-keys="">
          {STACK_ICONS.map(({ name, icon: Icon }, i) => (
            <button key={name} type="button" aria-label={name} aria-pressed={i === index} onClick={() => setIndex(i)}>
              <Icon aria-hidden="true" title="" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Keypad;
