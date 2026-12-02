// Herat-school (Behzad-inspired) miniature kit: flat stacked perspective, lapis/turquoise/gold palette,
// fine outlines, no modelling or vanishing points. Everything is original SVG drawn for this project.
import React from "react";
import { AbsoluteFill, Easing, interpolate, staticFile } from "remotion";
import { loadFont } from "@remotion/fonts";
import { clamp } from "../enerjino/ui";

export const NASTALIQ = "Noto Nastaliq Urdu";
loadFont({
  family: NASTALIQ,
  url: staticFile("fonts/noto-nastaliq-urdu-arabic-400-normal.woff2"),
  weight: "400",
});
loadFont({
  family: NASTALIQ,
  url: staticFile("fonts/noto-nastaliq-urdu-arabic-700-normal.woff2"),
  weight: "700",
});

export const H = {
  lapis: "#1F3B8A",
  lapisD: "#142A63",
  turq: "#2E9C94",
  turqL: "#63C2B4",
  gold: "#C9A13B",
  goldL: "#E8CD78",
  sky: "#D9BC6A",
  ivory: "#F6EDD6",
  paper: "#EADBB7",
  verm: "#B5392B",
  rose: "#D9968A",
  ochre: "#C98B4A",
  sage: "#8FA661",
  grass: "#A3B56A",
  cypress: "#2F5B3B",
  leaf: "#5C8A48",
  ink: "#2A1E14",
  smoke: "#8C8378",
};

// The picture panel on screen (captions sit below it, like text under a miniature).
export const PANEL = { x: 60, y: 160, w: 960, h: 1220 };

const easeIO = Easing.bezier(0.45, 0, 0.25, 1);

/** 0→1 "coming alive" ramp. */
export const alive = (t: number, at: number, d = 0.8) =>
  interpolate(t, [at, at + d], [0, 1], {
    ...clamp,
    easing: Easing.bezier(0.2, 0.7, 0.3, 1),
  });

/** Smooth keyframed value (camera moves). */
export const kf = (t: number, times: number[], values: number[]) =>
  interpolate(t, times, values, { ...clamp, easing: easeIO });

/** Group that fades and settles into place. */
export const Alive: React.FC<{
  t: number;
  at: number;
  d?: number;
  dy?: number;
  children: React.ReactNode;
}> = ({ t, at, d = 0.8, dy = 10, children }) => {
  const a = alive(t, at, d);
  if (a <= 0) return null;
  return (
    <g opacity={a} transform={`translate(0 ${(1 - a) * dy})`}>
      {children}
    </g>
  );
};

/** Outline that draws itself, then its fill fades in. */
export const Inked: React.FC<{
  d: string;
  t: number;
  at: number;
  fill?: string;
  stroke?: string;
  w?: number;
  dur?: number;
}> = ({ d, t, at, fill = "none", stroke = H.ink, w = 2.5, dur = 0.9 }) => {
  const p = interpolate(t, [at, at + dur], [1, 0], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  const f = interpolate(t, [at + dur * 0.6, at + dur * 1.3], [0, 1], clamp);
  if (p >= 0.999) return null;
  return (
    <g>
      {fill !== "none" && <path d={d} fill={fill} opacity={f} />}
      <path
        d={d}
        pathLength={1}
        fill="none"
        stroke={stroke}
        strokeWidth={w}
        strokeDasharray="1 1"
        strokeDashoffset={p}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </g>
  );
};

export const circ = (cx: number, cy: number, r: number) =>
  `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;

// ---------- Landscape motifs ----------

export const Cypress: React.FC<{ x: number; y: number; h?: number }> = ({
  x,
  y,
  h = 220,
}) => {
  const w = h * 0.16;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d={`M0 ${-h}C${w * 0.9} ${-h * 0.7} ${w * 1.2} ${-h * 0.25} ${w * 0.5} 0H${-w * 0.5}C${-w * 1.2} ${-h * 0.25} ${-w * 0.9} ${-h * 0.7} 0 ${-h}Z`}
        fill={H.cypress}
        stroke={H.ink}
        strokeWidth={1.5}
      />
      {[0.25, 0.45, 0.65].map((k) => (
        <path
          key={k}
          d={`M${-w * 0.5} ${-h * k}Q0 ${-h * k - 10} ${w * 0.5} ${-h * k}`}
          fill="none"
          stroke={H.leaf}
          strokeWidth={2}
        />
      ))}
      <rect x={-3} y={0} width={6} height={12} fill={H.ink} />
    </g>
  );
};

/** Flowering tree: twisting trunk, crown of white/pink blossoms. `bloom` 0→1 grows the blossoms. */
export const BlossomTree: React.FC<{
  x: number;
  y: number;
  s?: number;
  bloom?: number;
  seed?: number;
}> = ({ x, y, s = 1, bloom = 1, seed = 1 }) => {
  const dots = Array.from({ length: 26 }, (_, i) => {
    const a = (i * 137.5 + seed * 40) * (Math.PI / 180);
    const r = 18 + ((i * 29 + seed * 13) % 52);
    return {
      cx: Math.cos(a) * r * 1.2,
      cy: -150 + Math.sin(a) * r * 0.8,
      c: i % 3 === 0 ? H.rose : "#FFF8EC",
    };
  });
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path
        d="M-6 0C-10 -40 6 -70 -4 -110M-4 -100C-30 -120 -40 -130 -55 -150M-2 -105C20 -125 35 -135 50 -160"
        fill="none"
        stroke="#5A3B22"
        strokeWidth={8}
        strokeLinecap="round"
      />
      <ellipse
        cx={0}
        cy={-150}
        rx={85}
        ry={62}
        fill={H.leaf}
        stroke={H.ink}
        strokeWidth={1.5}
      />
      {dots.map((d, i) => (
        <circle
          key={i}
          cx={d.cx}
          cy={d.cy}
          r={5.5 * Math.max(0, Math.min(1, bloom * 1.6 - (i / 26) * 0.6))}
          fill={d.c}
        />
      ))}
    </g>
  );
};

/** Chinese-style cloud scroll common in Herat painting. */
export const CloudScroll: React.FC<{
  x: number;
  y: number;
  s?: number;
  color?: string;
}> = ({ x, y, s = 1, color = "#FFF8EC" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path
      d="M-90 10C-110 -10 -80 -35 -60 -20C-55 -45 -20 -50 -10 -28C0 -55 45 -50 45 -22C70 -35 100 -10 80 10C95 25 70 40 55 28C40 45 10 40 5 25C-15 42 -45 40 -50 22C-70 35 -100 30 -90 10Z"
      fill={color}
      stroke={H.gold}
      strokeWidth={3}
    />
    <path
      d="M-40 0C-30 -12 -15 -5 -20 5M20 -5C30 -18 48 -8 40 4"
      fill="none"
      stroke={H.gold}
      strokeWidth={2.5}
    />
  </g>
);

/** Smoke made of grey cloud curls; `amount` 0→1 scales the plume. */
export const Smoke: React.FC<{
  x: number;
  y: number;
  amount: number;
  t: number;
}> = ({ x, y, amount, t }) => (
  <g transform={`translate(${x} ${y})`} opacity={0.35 + 0.65 * amount}>
    {[0, 1, 2, 3].map((i) => {
      const ph = (t * 0.35 + i / 4) % 1;
      const s = (0.5 + ph * 1.2) * (0.35 + 0.65 * amount);
      return (
        <g
          key={i}
          transform={`translate(${ph * 60 * (i % 2 ? 1 : -0.6)} ${-30 - ph * 260 * (0.5 + amount * 0.5)}) scale(${s})`}
          opacity={1 - ph}
        >
          <CloudScroll x={0} y={0} s={0.7} color={H.smoke} />
        </g>
      );
    })}
  </g>
);

/** Rocky horizon with lobed "sponge" rocks. */
export const Hills: React.FC<{ y: number; w: number; color?: string }> = ({
  y,
  w,
  color = H.rose,
}) => {
  let d = `M0 ${y + 60}`;
  for (let x = 0; x <= w; x += 120) {
    const h = 50 + ((x * 7) % 70);
    d += `C${x + 20} ${y - h} ${x + 100} ${y - h} ${x + 120} ${y + 20}`;
  }
  d += `V${y + 200}H0Z`;
  return <path d={d} fill={color} stroke={H.gold} strokeWidth={3} />;
};

/** Turquoise stream with moving silver ripples. */
export const Stream: React.FC<{ d: string; t: number; w?: number }> = ({
  d,
  t,
  w = 44,
}) => (
  <g>
    <path
      d={d}
      fill="none"
      stroke={H.turq}
      strokeWidth={w}
      strokeLinecap="round"
    />
    <path
      d={d}
      fill="none"
      stroke="#E7F4EF"
      strokeWidth={3}
      strokeDasharray="18 26"
      strokeDashoffset={-t * 40}
      strokeLinecap="round"
    />
  </g>
);

/** Flat ground with scattered tiny flowers. */
export const Meadow: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  seed?: number;
  bloom?: number;
}> = ({ x, y, w, h, seed = 3, bloom = 1 }) => {
  const n = Math.floor((w * h) / 9000);
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={H.grass} />
      {Array.from({ length: n }, (_, i) => {
        const fx = x + ((i * 97 + seed * 31) % w);
        const fy = y + ((i * 53 + seed * 17) % h);
        const c =
          i % 4 === 0
            ? H.verm
            : i % 4 === 1
              ? "#FFF8EC"
              : i % 4 === 2
                ? H.goldL
                : H.rose;
        return <circle key={i} cx={fx} cy={fy} r={4 * bloom} fill={c} />;
      })}
    </g>
  );
};

// ---------- Architecture ----------

/** Pointed (four-centred) arch path, base centred on (cx, y). */
export const archPath = (cx: number, y: number, w: number, h: number) =>
  `M${cx - w / 2} ${y}V${y - h * 0.6}Q${cx - w / 2} ${y - h * 0.92} ${cx} ${y - h}Q${cx + w / 2} ${y - h * 0.92} ${cx + w / 2} ${y - h * 0.6}V${y}Z`;

/** Tiled pavilion with an iwan; `children` render inside the iwan (interior scene). */
export const Pavilion: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  dome?: boolean;
  children?: React.ReactNode;
}> = ({ x, y, w, h, dome = true, children }) => {
  const id = `tile${x}${y}`;
  return (
    <g>
      <defs>
        <pattern id={id} width="28" height="28" patternUnits="userSpaceOnUse">
          <rect width="28" height="28" fill={H.ivory} />
          <path
            d="M14 2L26 14L14 26L2 14Z"
            fill="none"
            stroke={H.turq}
            strokeWidth={2}
          />
          <circle cx="14" cy="14" r="3" fill={H.lapis} />
        </pattern>
      </defs>
      {dome && (
        <path
          d={`M${x + w * 0.3} ${y - h}Q${x + w * 0.3} ${y - h - w * 0.32} ${x + w / 2} ${y - h - w * 0.38}Q${x + w * 0.7} ${y - h - w * 0.32} ${x + w * 0.7} ${y - h}Z`}
          fill={H.turq}
          stroke={H.ink}
          strokeWidth={2}
        />
      )}
      <rect
        x={x}
        y={y - h}
        width={w}
        height={h}
        fill={`url(#${id})`}
        stroke={H.ink}
        strokeWidth={2}
      />
      <rect
        x={x}
        y={y - h}
        width={w}
        height={18}
        fill={H.lapis}
        stroke={H.gold}
        strokeWidth={2}
      />
      <path
        d={archPath(x + w / 2, y, w * 0.56, h * 0.82)}
        fill={H.lapisD}
        stroke={H.gold}
        strokeWidth={5}
      />
      <g>{children}</g>
    </g>
  );
};

/** Fortified tiled wall segment. */
export const TiledWall: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
}> = ({ x, y, w, h }) => (
  <g>
    <rect
      x={x}
      y={y - h}
      width={w}
      height={h}
      fill={H.ochre}
      stroke={H.ink}
      strokeWidth={2}
    />
    {Array.from({ length: Math.floor(h / 24) }, (_, r) => (
      <path
        key={r}
        d={`M${x} ${y - r * 24}H${x + w}`}
        stroke="#A8703A"
        strokeWidth={1.5}
      />
    ))}
    {Array.from({ length: Math.floor(w / 36) }, (_, i) => (
      <path
        key={i}
        d={`M${x + i * 36 + 4} ${y - h}v-18h22v18`}
        fill={H.ochre}
        stroke={H.ink}
        strokeWidth={1.5}
      />
    ))}
    <rect
      x={x}
      y={y - h * 0.55}
      width={w}
      height={14}
      fill={H.turq}
      stroke={H.gold}
      strokeWidth={1.5}
    />
  </g>
);

/** Brick chimney styled like a minaret. */
export const Chimney: React.FC<{ x: number; y: number; h: number }> = ({
  x,
  y,
  h,
}) => (
  <g>
    <path
      d={`M${x - 30} ${y}L${x - 20} ${y - h}H${x + 20}L${x + 30} ${y}Z`}
      fill="#A5643A"
      stroke={H.ink}
      strokeWidth={2}
    />
    {Array.from({ length: Math.floor(h / 40) }, (_, i) => (
      <path
        key={i}
        d={`M${x - 28 + i * 0.3} ${y - i * 40 - 20}H${x + 28}`}
        stroke={H.gold}
        strokeWidth={2}
      />
    ))}
    <rect
      x={x - 28}
      y={y - h - 14}
      width={56}
      height={14}
      fill={H.lapis}
      stroke={H.gold}
      strokeWidth={2}
    />
  </g>
);

/** Slender gold lattice tower (the grid, drawn as a decorative minaret). */
export const GridTower: React.FC<{ x: number; y: number; h: number }> = ({
  x,
  y,
  h,
}) => {
  let d = `M${x - 26} ${y}L${x - 6} ${y - h}M${x + 26} ${y}L${x + 6} ${y - h}M${x - 40} ${y - h + 30}H${x + 40}`;
  for (let k = 0; k < 5; k++) {
    const y1 = y - (k * h) / 5;
    const y2 = y - ((k + 1) * h) / 5;
    const w1 = 26 - (k * 20) / 5;
    const w2 = 26 - ((k + 1) * 20) / 5;
    d += `M${x - w1} ${y1}L${x + w2} ${y2}M${x + w1} ${y1}L${x - w2} ${y2}`;
  }
  return (
    <path
      d={d}
      fill="none"
      stroke={H.gold}
      strokeWidth={4}
      strokeLinecap="round"
    />
  );
};

/** Gold thread between two points; `strain` 0→1 makes it tremble. */
export const Wire: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  t: number;
  strain: number;
}> = ({ x1, y1, x2, y2, t, strain }) => {
  const sag = 40 + Math.sin(t * 18) * 14 * strain;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 + sag;
  return (
    <path
      d={`M${x1} ${y1}Q${mx} ${my} ${x2} ${y2}`}
      fill="none"
      stroke={strain > 0.4 ? H.verm : H.goldL}
      strokeWidth={3 + strain * 2}
    />
  );
};

/** Gear wheel (the "device"), rotating with `angle`. */
export const Gear: React.FC<{
  x: number;
  y: number;
  r: number;
  angle: number;
  color?: string;
}> = ({ x, y, r, angle, color = H.gold }) => {
  const teeth = 10;
  let d = "";
  for (let i = 0; i < teeth; i++) {
    const a0 = (i / teeth) * Math.PI * 2;
    const a1 = a0 + Math.PI / teeth;
    const p = (a: number, rr: number) =>
      `${(rr * Math.cos(a)).toFixed(1)} ${(rr * Math.sin(a)).toFixed(1)}`;
    d += `${i ? "L" : "M"}${p(a0, r)}L${p(a0 + 0.08, r * 1.22)}L${p(a1 - 0.08, r * 1.22)}L${p(a1, r)}`;
  }
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <path d={d + "Z"} fill={color} stroke={H.ink} strokeWidth={2} />
      <circle r={r * 0.62} fill={H.lapis} stroke={H.ink} strokeWidth={2} />
      {[0, 60, 120].map((a) => (
        <path
          key={a}
          d={`M${-r * 0.6} 0H${r * 0.6}`}
          transform={`rotate(${a})`}
          stroke={H.goldL}
          strokeWidth={4}
        />
      ))}
      <circle r={r * 0.15} fill={H.gold} />
    </g>
  );
};

/** Hearth / furnace with a flame of size `amount`. */
export const Furnace: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  amount: number;
  t: number;
}> = ({ x, y, w, h, amount, t }) => {
  const fl = (k: number, c: string, s: number) => {
    const wob = Math.sin(t * 9 + k) * 6;
    const fh = h * 0.7 * s * (0.3 + 0.7 * amount);
    return (
      <path
        key={k}
        d={`M${x - w * 0.25 * s} ${y}C${x - w * 0.3 * s} ${y - fh * 0.5} ${x + wob} ${y - fh * 0.6} ${x + wob * 0.5} ${y - fh}C${x + w * 0.1 + wob} ${y - fh * 0.6} ${x + w * 0.3 * s} ${y - fh * 0.5} ${x + w * 0.25 * s} ${y}Z`}
        fill={c}
      />
    );
  };
  return (
    <g>
      <path
        d={archPath(x, y + 10, w + 40, h + 50)}
        fill={H.ochre}
        stroke={H.ink}
        strokeWidth={2}
      />
      <path
        d={archPath(x, y, w, h)}
        fill={H.ink}
        stroke={H.gold}
        strokeWidth={4}
      />
      {fl(1, H.verm, 1)}
      {fl(2, "#E5862F", 0.75)}
      {fl(3, H.goldL, 0.45)}
    </g>
  );
};

// ---------- Figures ----------

/** Slender miniature figure: turban, robe, sash. `arm` angle (deg) for the raised arm. */
export const Figure: React.FC<{
  x: number;
  y: number;
  s?: number;
  robe?: string;
  arm?: number;
  flip?: boolean;
}> = ({ x, y, s = 1, robe = H.verm, arm = 20, flip = false }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path
      d="M-16 0L-11 -62H11L16 0Z"
      fill={robe}
      stroke={H.ink}
      strokeWidth={1.5}
    />
    <rect x={-11} y={-44} width={22} height={5} fill={H.gold} />
    <path
      d="M10 -58L28 -40"
      transform={`rotate(${-arm} 10 -58)`}
      stroke={robe}
      strokeWidth={7}
      strokeLinecap="round"
    />
    <circle
      cx={0}
      cy={-70}
      r={8}
      fill="#E9C9A6"
      stroke={H.ink}
      strokeWidth={1.2}
    />
    <ellipse
      cx={0}
      cy={-79}
      rx={11}
      ry={7}
      fill="#FFF8EC"
      stroke={H.ink}
      strokeWidth={1.2}
    />
  </g>
);

/** Archer drawing a bow (faces left). `draw` 0→1 pulls the string, released after. */
export const Archer: React.FC<{
  x: number;
  y: number;
  s?: number;
  draw: number;
}> = ({ x, y, s = 1, draw }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path
      d="M-16 0L-11 -62H11L16 0Z"
      fill={H.lapis}
      stroke={H.ink}
      strokeWidth={1.5}
    />
    <rect x={-11} y={-44} width={22} height={5} fill={H.gold} />
    <path
      d="M-6 -56L-40 -60"
      stroke={H.lapis}
      strokeWidth={7}
      strokeLinecap="round"
    />
    <path
      d={`M8 -56L${12 + draw * 10} -58`}
      stroke={H.lapis}
      strokeWidth={7}
      strokeLinecap="round"
    />
    <path
      d="M-46 -92Q-66 -60 -46 -28"
      fill="none"
      stroke="#5A3B22"
      strokeWidth={4}
    />
    <path
      d={`M-46 -92L${-40 + draw * 26} -60L-46 -28`}
      fill="none"
      stroke={H.ink}
      strokeWidth={1.5}
    />
    <circle
      cx={0}
      cy={-70}
      r={8}
      fill="#E9C9A6"
      stroke={H.ink}
      strokeWidth={1.2}
    />
    <ellipse
      cx={0}
      cy={-79}
      rx={11}
      ry={7}
      fill="#FFF8EC"
      stroke={H.ink}
      strokeWidth={1.2}
    />
  </g>
);

export const Bird: React.FC<{
  x: number;
  y: number;
  s?: number;
  t: number;
}> = ({ x, y, s = 1, t }) => {
  const f = Math.sin(t * 10) * 8;
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d={`M-18 ${f}Q-8 -6 0 2Q8 -6 18 ${f}`}
      fill="none"
      stroke={H.ink}
      strokeWidth={2.5}
      strokeLinecap="round"
    />
  );
};

// ---------- Text furniture (legible, screen-space) ----------

/** Shamseh medallion with text. */
export const Shamseh: React.FC<{
  x: number;
  y: number;
  r: number;
  t: number;
  at: number;
  label: string;
  sub?: string;
  pre?: string;
}> = ({ x, y, r, t, at, label, sub, pre }) => {
  const a = alive(t, at, 0.9);
  if (a <= 0) return null;
  const petals = Array.from({ length: 16 }, (_, i) => {
    const ang = (i / 16) * Math.PI * 2;
    return `M${Math.cos(ang) * r} ${Math.sin(ang) * r}Q${Math.cos(ang + 0.2) * r * 1.25} ${Math.sin(ang + 0.2) * r * 1.25} ${Math.cos(ang + 0.39) * r} ${Math.sin(ang + 0.39) * r}`;
  }).join("");
  return (
    <g
      transform={`translate(${x} ${y}) scale(${0.85 + 0.15 * a}) rotate(${(1 - a) * -20})`}
      opacity={a}
    >
      <path d={petals} fill={H.gold} stroke={H.ink} strokeWidth={1.5} />
      <circle r={r} fill={H.lapis} stroke={H.gold} strokeWidth={6} />
      <circle
        r={r * 0.86}
        fill="none"
        stroke={H.goldL}
        strokeWidth={2}
        strokeDasharray="4 6"
      />
      {pre && (
        <text
          textAnchor="middle"
          direction="rtl"
          y={-r * 0.22}
          fontSize={r * 0.22}
          fontWeight={500}
          fill={H.goldL}
        >
          {pre}
        </text>
      )}
      <text
        textAnchor="middle"
        direction="rtl"
        y={sub ? -4 : pre ? r * 0.22 : 14}
        fontSize={r * 0.32}
        fontWeight={900}
        fill={H.ivory}
      >
        {label}
      </text>
      {sub &&
        sub.split("|").map((line, k, all) => (
          <text
            key={k}
            textAnchor="middle"
            direction="rtl"
            y={r * (all.length > 1 ? 0.3 : 0.38) + k * r * 0.22}
            fontSize={r * 0.19}
            fontWeight={500}
            fill={H.goldL}
          >
            {line}
          </text>
        ))}
    </g>
  );
};

/** Cartouche label (کتیبه), positioned in panel coordinates (render it inside the panel). */
export const Cartouche: React.FC<{
  t: number;
  at: number;
  x: number; // centre, panel coords
  y: number;
  size?: number;
  out?: number;
  nastaliq?: boolean;
  tone?: "lapis" | "ivory";
  children: React.ReactNode;
}> = ({
  t,
  at,
  x,
  y,
  size = 46,
  out,
  nastaliq = false,
  tone = "lapis",
  children,
}) => {
  const a = alive(t, at, 0.7);
  const o = out === undefined ? 1 : 1 - alive(t, out, 0.4);
  if (a <= 0 || o <= 0) return null;
  const lapis = tone === "lapis";
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: "translate(-50%, -50%)",
        opacity: a * o,
      }}
    >
      <div
        style={{
          scale: String(0.92 + 0.08 * a),
          background: lapis ? H.lapis : H.ivory,
          color: lapis ? H.ivory : H.ink,
          border: `4px solid ${H.gold}`,
          outline: `2px solid ${lapis ? H.lapisD : H.gold}`,
          outlineOffset: 4,
          borderRadius: size * 0.9,
          padding: nastaliq
            ? `${size * 0.05}px ${size * 0.8}px ${size * 0.45}px`
            : `${size * 0.14}px ${size * 0.6}px`,
          fontFamily: nastaliq ? NASTALIQ : undefined,
          fontSize: size,
          fontWeight: nastaliq ? 700 : 900,
          lineHeight: nastaliq ? 2.1 : 1.45,
          whiteSpace: "nowrap",
          boxShadow: "0 6px 0 rgba(42,30,20,0.25)",
        }}
      >
        {children}
      </div>
    </div>
  );
};

/** Paper margin, illuminated border and header band around the picture panel. */
export const Folio: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { x, y, w, h } = PANEL;
  return (
    <AbsoluteFill style={{ background: H.paper }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
        }}
      >
        <defs>
          <pattern
            id="vine"
            width="90"
            height="90"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 45C20 25 40 65 60 45S80 25 90 45"
              fill="none"
              stroke={H.gold}
              strokeOpacity={0.35}
              strokeWidth={2}
            />
            <circle cx="30" cy="38" r="4" fill={H.gold} fillOpacity={0.3} />
            <circle cx="72" cy="52" r="4" fill={H.gold} fillOpacity={0.3} />
          </pattern>
          <pattern
            id="band"
            width="34"
            height="34"
            patternUnits="userSpaceOnUse"
          >
            <rect width="34" height="34" fill={H.lapis} />
            <path
              d="M17 6L28 17L17 28L6 17Z"
              fill="none"
              stroke={H.goldL}
              strokeWidth={2}
            />
            <circle cx="17" cy="17" r="3" fill="#FFF8EC" />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill="url(#vine)" />
        <rect
          x={x - 26}
          y={y - 26}
          width={w + 52}
          height={h + 52}
          fill="url(#band)"
          stroke={H.gold}
          strokeWidth={6}
        />
        <rect
          x={x - 6}
          y={y - 6}
          width={w + 12}
          height={h + 12}
          fill={H.gold}
        />
        {/* Header band (sarlowh) */}
        <path
          d={`M${x + 120} 70H${x + w - 120}L${x + w - 80} 105L${x + w - 120} 140H${x + 120}L${x + 80} 105Z`}
          fill={H.lapis}
          stroke={H.gold}
          strokeWidth={5}
        />
        <circle cx={540} cy={105} r={12} fill={H.gold} />
        <circle cx={420} cy={105} r={6} fill={H.goldL} />
        <circle cx={660} cy={105} r={6} fill={H.goldL} />
      </svg>
      <div
        style={{
          position: "absolute",
          left: x,
          top: y,
          width: w,
          height: h,
          overflow: "hidden",
          background: H.sky,
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};

/** Camera inside the panel: world coords → panel, panning/zooming smoothly. */
export const World: React.FC<{
  tx: number;
  ty: number;
  s?: number;
  children: React.ReactNode;
}> = ({ tx, ty, s = 1, children }) => (
  <svg
    viewBox={`0 0 ${PANEL.w} ${PANEL.h}`}
    style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
  >
    <g transform={`translate(${tx} ${ty}) scale(${s})`}>{children}</g>
  </svg>
);
