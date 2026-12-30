export const SCREEN_WIDTH = 900;
export const SCREEN_HEIGHT = 520;

export type DisplayState = {
  channel: "projects" | "stack" | "hours" | "clock";
  index: number;
  count: number;
  title: string;
  value: string;
  caption: string;
  dayShare?: number;
};

const ORANGE = "#ff6321";
const WHITE = "#f4f4f4";
const DIM = "#b5b5b8";
const FAINT = "#ffffff30";
const { PI, sin, cos, floor, min, max, round } = Math;

export function createDisplay(c: CanvasRenderingContext2D, fontFamily: string) {
  function text(
    value: string,
    x: number,
    y: number,
    size: number,
    { color = WHITE, align = "left" as CanvasTextAlign, width = 820 } = {},
  ) {
    c.font = `500 ${size}px ${fontFamily}`;
    c.fillStyle = color;
    c.textAlign = align;
    c.textBaseline = "middle";
    c.fillText(value, x, y, width);
  }

  function rect(x: number, y: number, w: number, h: number, color: string) {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  }

  function dot(x: number, y: number, r: number, color: string) {
    c.beginPath();
    c.arc(x, y, r, 0, PI * 2);
    c.fillStyle = color;
    c.fill();
  }

  function stroke(color: string, width: number, points: [number, number][]) {
    c.beginPath();
    for (const [x, y] of points) c.lineTo(x, y);
    c.strokeStyle = color;
    c.lineWidth = width;
    c.stroke();
  }

  function fitted(value: string, size: number, width: number) {
    c.font = `500 ${size}px ${fontFamily}`;
    return min(size, (size * width) / max(1, c.measureText(value).width));
  }

  function shortened(value: string, size: number, width: number) {
    c.font = `500 ${size}px ${fontFamily}`;
    if (c.measureText(value).width <= width) return value;
    const words = value.split(" ");
    while (words.length > 1 && c.measureText(`${words.join(" ")}…`).width > width) words.pop();
    return `${words.join(" ")}…`;
  }

  function header(title: string, right: string) {
    rect(44, 53, 20, 20, ORANGE);
    text(shortened(title, 52, 590), 84, 64, 52, { width: 590 });
    text(right, 858, 64, 36, { color: DIM, align: "right", width: 190 });
  }

  function ruler(index: number, count: number) {
    for (let i = 0; i <= 80; i++) {
      const major = i % 10 === 0;
      rect(44 + i * 10.15, major ? 458 : 466, major ? 4 : 3, major ? 24 : 12, "#8d8d90");
    }
    rect(44 + 812 * ((index + 0.5) / count) - 5, 446, 10, 44, ORANGE);
  }

  const fade = c.createLinearGradient(36, 0, 864, 0);
  for (const [stop, alpha] of [
    [0, 0],
    [0.14, 1],
    [0.86, 1],
    [1, 0],
  ]) {
    fade.addColorStop(stop, `rgba(246, 246, 246, ${alpha})`);
  }

  function radio(t: number) {
    const LINES = 24;
    const wave = (x: number, line: number) => {
      const u = x / SCREEN_WIDTH;
      const k = line / (LINES - 1) - 0.5;
      const swell = 0.35 + 0.65 * sin(PI * u) ** 2;
      return (
        232 +
        swell *
        (72 * sin(u * 6.4 + t * 0.55 + k * 2.2) +
          40 * sin(u * 11.5 - t * 0.42 + k * 3.4) +
          k * 150 * cos(u * 5.1 - t * 0.3))
      );
    };

    c.strokeStyle = fade;
    c.lineWidth = 2.1;
    for (let line = 0; line < LINES; line++) {
      c.globalAlpha = 0.42 + 0.58 * (line / (LINES - 1));
      c.beginPath();
      for (let x = 36; x <= 864; x += 6) c.lineTo(x, wave(x, line));
      c.stroke();
    }
    c.globalAlpha = 1;

    const x = 450 + 250 * sin(t * 0.32 + 0.9);
    stroke("#ff63218c", 3, [
      [x, 84],
      [x, 384],
    ]);
    dot(x, wave(x, (LINES - 1) / 2), 10, ORANGE);
  }

  function survey(t: number) {
    const columns: [number, number][][] = [
      [[96, 232]],
      [0, 1, 2].map((i) => [360, 142 + i * 90] as [number, number]),
      Array.from({ length: 9 }, (_, i) => [780, 112 + i * 30] as [number, number]),
    ];
    const curve = (from: [number, number], to: [number, number], p: number): [number, number] => {
      const s = p * p * (3 - 2 * p);
      return [from[0] + (to[0] - from[0]) * p, from[1] + (to[1] - from[1]) * s];
    };
    const link = (from: [number, number], to: [number, number], color: string) =>
      stroke(color, 2, Array.from({ length: 21 }, (_, i) => curve(from, to, i / 20)));

    for (const group of columns[1]) link(columns[0][0], group, "#97979b");
    columns[2].forEach((person, i) => link(columns[1][floor(i / 3)], person, "#5d5d61"));

    for (let i = 0; i < 4; i++) {
      const person = (i * 5 + floor(t * 0.5 + i * 0.25)) % 9;
      const p = (t * 0.5 + i * 0.25) % 1;
      const [x, y] =
        p < 0.5
          ? curve(columns[2][person], columns[1][floor(person / 3)], p * 2)
          : curve(columns[1][floor(person / 3)], columns[0][0], p * 2 - 1);
      dot(x, y, 7, ORANGE);
    }

    dot(...columns[0][0], 26, WHITE);
    for (const group of columns[1]) dot(...group, 14, WHITE);
    for (const person of columns[2]) rect(person[0] - 1, person[1] - 7, 60, 14, "#d5d5d7");
  }

  function chain(t: number) {
    const size = 128;
    const gap = 200;
    const shift = (t * 34) % gap;
    const passed = floor((t * 34) / gap);
    for (let i = -1; i < 6; i++) {
      const x = 40 + i * gap - shift + 40;
      const y = 168;
      const checking = x > 330 && x < 530;
      c.strokeStyle = checking ? ORANGE : WHITE;
      c.lineWidth = checking ? 5 : 3;
      c.strokeRect(x, y, size, size);
      stroke("#8d8d90", 3, [
        [x + size + 9, y + size / 2],
        [x + gap - 9, y + size / 2],
      ]);
      for (let k = 0; k < 16; k++) {
        const on = sin((i + passed + 9) * 12.9 + k * 78.2) > -0.1;
        rect(x + 22 + (k % 4) * 23, y + 22 + floor(k / 4) * 23, 15, 15, on ? (checking ? ORANGE : WHITE) : "#404043");
      }
    }
  }

  function detection(t: number) {
    const targets = [
      { x: 118, y: 126, w: 200, h: 150 },
      { x: 398, y: 178, w: 232, h: 164 },
      { x: 676, y: 116, w: 150, h: 178 },
    ];
    const step = t * 0.45;
    const from = targets[floor(step) % 3];
    const to = targets[(floor(step) + 1) % 3];
    const p = min(1, max(0, ((step % 1) - 0.62) / 0.3));
    const s = p * p * (3 - 2 * p);
    const box = {
      x: from.x + (to.x - from.x) * s,
      y: from.y + (to.y - from.y) * s,
      w: from.w + (to.w - from.w) * s,
      h: from.h + (to.h - from.h) * s,
    };

    for (let row = 0; row < 18; row++) {
      for (let col = 0; col < 55; col++) {
        const x = 50 + col * 15;
        const y = 108 + row * 15;
        const target = targets.some((r) => x > r.x && x < r.x + r.w && y > r.y && y < r.y + r.h);
        const weave = (col + row) % 2 ? 0.55 : 1;
        rect(x, y, target ? 9 * weave + 2 : 3, target ? 6 : 3, target ? "#e6e6e8" : "#6a6a6e");
      }
    }

    const m = 12;
    const arm = 34;
    const [x1, y1, x2, y2] = [box.x - m, box.y - m, box.x + box.w + m, box.y + box.h + m];
    for (const [x, y, dx, dy] of [
      [x1, y1, 1, 1],
      [x2, y1, -1, 1],
      [x1, y2, 1, -1],
      [x2, y2, -1, -1],
    ]) {
      stroke(ORANGE, 6, [
        [x + arm * dx, y],
        [x, y],
        [x, y + arm * dy],
      ]);
    }
  }

  function desk(t: number) {
    for (let row = 0; row < 5; row++) {
      const y = 116 + row * 50;
      rect(46, y + 34, 808, 2, FAINT);
      for (let i = 0; i < 4; i++) {
        const speed = 26 + row * 7;
        const x = 46 + ((t * speed + i * 216 + row * 87) % 864);
        const w = min(120, 854 - x);
        const lead = (i + row) % 5 === 0;
        if (w > 0) rect(x, y, w, 26, lead ? ORANGE : row % 2 ? "#a9a9ad" : WHITE);
        if (w > 100) {
          rect(x + 12, y + 8, 10, 10, "#101011");
          rect(x + 32, y + 11, 56, 4, "#101011");
        }
      }
    }
  }

  const projectScenes = [radio, survey, chain, detection, desk];

  function stack(state: DisplayState) {
    text(state.value, 44, 200, fitted(state.value, 118, 812));
    const gap = 812 / state.count;
    for (let i = 0; i < state.count; i++) {
      rect(44 + i * gap, 318, gap - 7, 22, i === state.index ? ORANGE : i < state.index ? "#d8d8da" : "#4a4a4e");
    }
  }

  function hours(state: DisplayState, t: number) {
    const words = state.value.split(" ");
    const half = Math.ceil(words.length / 2);
    const lines = words.length > 2 ? [words.slice(0, half).join(" "), words.slice(half).join(" ")] : [state.value];
    const size = min(...lines.map((line) => fitted(line, 100, 500)));
    lines.forEach((line, i) => text(line, 44, (lines.length > 1 ? 142 : 192) + i * 100, size));
    text(state.caption, 46, 326, 36, { color: DIM, width: 500 });
    c.save();
    c.translate(722, 236);
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * PI * 2;
      const major = i % 5 === 0;
      const lit = state.dayShare !== undefined && i / 60 < state.dayShare;
      stroke(lit ? ORANGE : major ? WHITE : "#7a7a7e", lit ? 5 : major ? 4 : 2, [
        [sin(a) * (major ? 104 : 112), -cos(a) * (major ? 104 : 112)],
        [sin(a) * 124, -cos(a) * 124],
      ]);
    }
    if (state.dayShare !== undefined) {
      text("of 24 h", 0, 0, 34, { color: DIM, align: "center", width: 170 });
      c.restore();
      return;
    }
    const sweep = t * 0.6;
    stroke(WHITE, 6, [
      [0, 0],
      [sin(-1.1) * 56, -cos(-1.1) * 56],
    ]);
    stroke(ORANGE, 5, [
      [-sin(sweep) * 18, cos(sweep) * 18],
      [sin(sweep) * 90, -cos(sweep) * 90],
    ]);
    dot(0, 0, 9, WHITE);
    c.restore();
  }

  function clock(state: DisplayState) {
    text(state.value, 44, 204, fitted(state.value, 190, 812));
    text(state.caption, 48, 334, 48, { color: DIM });
  }

  return function draw(state: DisplayState, t: number) {
    c.clearRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);

    for (let y = 130; y < 430; y += 30) {
      for (let x = 44; x < 870; x += 30) rect(x, y, 2, 2, "#ffffff1f");
    }

    const pad = (n: number) => String(n).padStart(2, "0");
    const position = state.count > 1 ? `${pad(state.index + 1)} / ${pad(state.count)}` : "";
    header(state.title, position);

    c.save();
    c.translate(0, 38);
    if (state.channel === "projects") projectScenes[state.index % projectScenes.length](t);
    if (state.channel === "stack") stack(state);
    if (state.channel === "hours") hours(state, t);
    if (state.channel === "clock") clock(state);
    c.restore();

    if (state.channel === "clock") ruler(new Date().getSeconds(), 60);
    else ruler(state.index, state.count);
  };
}

export const roundToDevice = (value: number) => round(value * min(window.devicePixelRatio || 1, 2));
