"use client";

import type { CSSProperties } from "react";
import { useRef } from "react";

const SWEEP = 270;
const TICKS = Array.from({ length: 41 }, (_, i) => -140 + i * 7);

type Drag = {
  pointerId: number;
  startX: number;
  startY: number;
  centerX: number;
  centerY: number;
  startIndex: number;
  circular: boolean;
  angle: number;
  turned: number;
  moved: boolean;
};

type DialProps = {
  label: string;
  index: number;
  count: number;
  valueText: string;
  onChange: (index: number) => void;
};

export function Dial({ label, index, count, valueText, onChange }: DialProps) {
  const dragRef = useRef<Drag | null>(null);
  const disabled = count === 1;
  const last = count - 1;
  const angle = disabled ? 0 : (index / last) * SWEEP - SWEEP / 2;

  const turnTo = (next: number) => {
    const clamped = Math.max(0, Math.min(last, next));
    if (clamped !== index) onChange(clamped);
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    const next = {
      ArrowLeft: index - 1,
      ArrowDown: index - 1,
      ArrowRight: index + 1,
      ArrowUp: index + 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    turnTo(next);
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || !event.isPrimary || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const box = event.currentTarget.getBoundingClientRect();
    const centerX = box.left + box.width / 2;
    const centerY = box.top + box.height / 2;
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      centerX,
      centerY,
      startIndex: index,
      circular: Math.hypot(event.clientX - centerX, event.clientY - centerY) > box.width * 0.2,
      angle: Math.atan2(event.clientY - centerY, event.clientX - centerX),
      turned: 0,
      moved: false,
    };
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const across = event.clientX - drag.startX;
    const up = drag.startY - event.clientY;
    if (!drag.moved && Math.hypot(across, up) < 6) return;
    drag.moved = true;

    const nextAngle = Math.atan2(event.clientY - drag.centerY, event.clientX - drag.centerX);
    const arc = nextAngle - drag.angle;
    drag.turned += Math.atan2(Math.sin(arc), Math.cos(arc));
    drag.angle = nextAngle;

    const stepAngle = Math.min(SWEEP / last, 40) * (Math.PI / 180);
    const stepDistance = event.currentTarget.offsetWidth * Math.min(0.3, 2 / count);
    turnTo(drag.startIndex + Math.round(drag.circular ? drag.turned / stepAngle : (across + up) / stepDistance));
  };

  const onPointerUp = (event: React.PointerEvent) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    dragRef.current = null;
    if (!drag.moved) onChange((index + 1) % count);
  };

  return (
    <div data-console-dial="">
      <svg viewBox="-50 -50 100 100" aria-hidden="true">
        {TICKS.map((tick, i) => (
          <line key={tick} y1={i % 5 === 0 ? -49 : -48} y2={-43.5} strokeWidth={i % 5 === 0 ? 1.5 : 0.8} transform={`rotate(${tick})`} />
        ))}
      </svg>
      <div
        role="slider"
        tabIndex={disabled ? -1 : 0}
        aria-label={label}
        aria-disabled={disabled}
        aria-valuemin={1}
        aria-valuemax={count}
        aria-valuenow={index + 1}
        aria-valuetext={valueText}
        data-console-knob=""
        style={{ "--angle": `${angle}deg` } as CSSProperties}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onLostPointerCapture={() => {
          dragRef.current = null;
        }}
      >
        <span aria-hidden="true" />
      </div>
    </div>
  );
}
