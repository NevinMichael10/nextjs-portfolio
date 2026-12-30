"use client";

import type { DisplayState } from "./display";
import { useEffect, useRef } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { createDisplay, roundToDevice, SCREEN_HEIGHT, SCREEN_WIDTH } from "./display";

export function ConsoleScreen({ state }: { state: DisplayState }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const visible = useInView(canvasRef);
  const reducedMotion = useReducedMotion() ?? false;
  const stateRef = useRef(state);
  const redrawRef = useRef<() => void>(() => { });

  useEffect(() => {
    stateRef.current = state;
    redrawRef.current();
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context || !visible) return;

    const fontFamily = getComputedStyle(canvas).fontFamily;
    const draw = createDisplay(context, fontFamily);
    let frame = 0;
    let lastPaint = 0;

    const paint = (now: number) => {
      draw(stateRef.current, reducedMotion ? 2.4 : now / 1000);
    };
    const resize = () => {
      canvas.width = roundToDevice(canvas.clientWidth);
      canvas.height = roundToDevice(canvas.clientHeight);
      context.setTransform(canvas.width / SCREEN_WIDTH, 0, 0, canvas.height / SCREEN_HEIGHT, 0, 0);
      paint(performance.now());
    };
    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      if (now - lastPaint < 32) return;
      lastPaint = now;
      paint(now);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    redrawRef.current = () => paint(performance.now());
    void document.fonts.load(`500 40px ${fontFamily}`).then(() => redrawRef.current());
    if (!reducedMotion) frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      redrawRef.current = () => { };
    };
  }, [visible, reducedMotion]);

  return <canvas ref={canvasRef} aria-hidden="true" className="font-mono" />;
}
