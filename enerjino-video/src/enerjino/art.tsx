// Line-art drawings, in 1080×1920 frame coordinates.
import React from "react";
import {C, Draw, circlePath} from "./ui";

/** Refinery skyline standing on y = base. Draws between `at` and roughly `at + span`. */
export const Refinery: React.FC<{t: number; at: number; base?: number; span?: number}> = ({
  t,
  at,
  base = 900,
  span = 2,
}) => {
  const b = base;
  const parts = [
    `M80 ${b}H1000`,
    `M100 ${b - 40}H1000`,
    `M120 ${b}V${b - 140}Q180 ${b - 185} 240 ${b - 140}V${b}`,
    `M290 ${b}V${b - 380}H330V${b}`,
    `M360 ${b}V${b - 300}H390V${b}`,
    `M440 ${b}V${b - 260}H520V${b}M430 ${b - 200}H530M430 ${b - 120}H530`,
    `${circlePath(640, b - 80, 70)}M592 ${b - 30}L575 ${b}M688 ${b - 30}L705 ${b}`,
    `M760 ${b}V${b - 420}H800V${b}`,
    `M830 ${b}V${b - 200}H980V${b}M850 ${b - 160}H960M850 ${b - 120}H960`,
  ];
  const step = span / parts.length;
  // Smoke puffs drifting up from the chimneys.
  const puffs = [
    {x: 310, y: b - 380},
    {x: 780, y: b - 420},
  ].flatMap((c, i) =>
    [0, 1, 2].map((k) => {
      const phase = ((t * 0.5 + k / 3 + i * 0.17) % 1 + 1) % 1;
      return (
        <circle
          key={`${i}-${k}`}
          cx={c.x + phase * 30}
          cy={c.y - 30 - phase * 140}
          r={14 + phase * 26}
          fill="none"
          stroke={C.yellow}
          strokeWidth={3}
          opacity={(t > at + span * 0.6 ? 1 : 0) * 0.35 * (1 - phase)}
        />
      );
    }),
  );
  return (
    <g>
      {parts.map((d, i) => (
        <Draw key={i} d={d} t={t} at={at + i * step} dur={step * 2.2} />
      ))}
      {puffs}
    </g>
  );
};

/** Lattice power pylon. */
export const pylonPath = (cx: number, base: number, h: number) => {
  const top = base - h;
  const half = (y: number) => 14 + ((y - top) / h) * 76; // half-width of the tower at y
  let d = `M${cx - 90} ${base}L${cx - 14} ${top}L${cx + 14} ${top}L${cx + 90} ${base}`;
  d += `M${cx - 115} ${top + 80}H${cx + 115}M${cx - 85} ${top + 160}H${cx + 85}`;
  d += `M${cx - 115} ${top + 80}v22M${cx + 115} ${top + 80}v22M${cx - 85} ${top + 160}v22M${cx + 85} ${top + 160}v22`;
  const levels = [top + 40, top + 120, top + 200, top + 290, base];
  for (let i = 0; i < levels.length - 1; i++) {
    const y1 = levels[i];
    const y2 = levels[i + 1];
    d += `M${cx - half(y1)} ${y1}L${cx + half(y2)} ${y2}M${cx + half(y1)} ${y1}L${cx - half(y2)} ${y2}`;
  }
  return d;
};

export const ICONS = {
  drop: "M0 -60C-40 -10 -45 20 -45 30A45 45 0 0 0 45 30C45 20 40 -10 0 -60Z",
  flame:
    "M0 -65C30 -30 45 -5 40 25C36 50 18 62 0 62C-18 62 -36 50 -40 25C-44 0 -20 -20 -10 -45C-5 -20 5 -15 10 -10C15 -30 8 -50 0 -65Z",
  bolt: "M15 -65L-35 10H0L-15 65L35 -10H0Z",
  check: "M-22 2L-6 18L24 -16",
  plus: "M0 -26V26M-26 0H26",
};

export const Icon: React.FC<{
  d: string;
  x: number;
  y: number;
  t: number;
  at: number;
  scale?: number;
  dur?: number;
  color?: string;
}> = ({d, x, y, t, at, scale = 1, dur = 0.7, color}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <Draw d={d} t={t} at={at} dur={dur} w={6 / scale} color={color} />
  </g>
);

/** Saffron flower, centered at (cx, cy). */
export const Saffron: React.FC<{t: number; at: number; cx: number; cy: number}> = ({
  t,
  at,
  cx,
  cy,
}) => {
  const petal = "M0 0C-70 -90 -60 -230 0 -300C60 -230 70 -90 0 0";
  const angles = [-62, -36, -12, 12, 36, 62];
  const stigmas = [
    "M0 -10C-20 -110 -50 -170 -95 -215",
    "M0 -10C5 -120 0 -190 10 -250",
    "M0 -10C25 -110 60 -165 100 -200",
  ];
  return (
    <g transform={`translate(${cx} ${cy})`}>
      <Draw d="M0 0C14 120 -12 260 0 370" t={t} at={at} dur={1} />
      <Draw d="M0 220C-60 160 -120 140 -170 150M0 280C70 220 130 210 175 222" t={t} at={at + 0.3} dur={1} w={4} />
      {angles.map((a, i) => (
        <g key={a} transform={`rotate(${a}) scale(${i % 2 ? 0.86 : 1})`}>
          <Draw d={petal} t={t} at={at + 0.4 + i * 0.12} dur={1.1} />
        </g>
      ))}
      {stigmas.map((d, i) => (
        <Draw key={i} d={d} t={t} at={at + 1.4 + i * 0.15} dur={0.8} w={7} color={C.saffron} />
      ))}
    </g>
  );
};
