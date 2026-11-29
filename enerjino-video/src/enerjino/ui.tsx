import React from "react";
import {AbsoluteFill, Easing, interpolate, staticFile} from "remotion";
import {loadFont} from "@remotion/fonts";

// Vazirmatn (SIL OFL 1.1), bundled in public/fonts so rendering needs no network.
export const fontFamily = "Vazirmatn";
for (const [file, weight] of [
  ["Regular", "400"],
  ["Medium", "500"],
  ["Bold", "700"],
  ["Black", "900"],
] as const) {
  loadFont({family: fontFamily, url: staticFile(`fonts/Vazirmatn-${file}.woff2`), weight});
}

export const C = {
  yellow: "#FFD300",
  charcoal: "#231F20",
  white: "#FFFFFF",
  muted: "#B8B2A2",
  saffron: "#D9542B",
};

export const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
const easeOut = Easing.bezier(0.16, 1, 0.3, 1);

/** 0→1 ramp starting at `at` (seconds) over `d` seconds. */
export const ramp = (t: number, at: number, d = 0.5) =>
  interpolate(t, [at, at + d], [0, 1], {...clamp, easing: easeOut});

/** Self-drawing stroke (uses pathLength=1 so any shape works). */
export const Draw: React.FC<{
  d: string;
  t: number;
  at: number;
  dur?: number;
  w?: number;
  color?: string;
  opacity?: number;
}> = ({d, t, at, dur = 1, w = 6, color = C.yellow, opacity = 1}) => {
  const p = interpolate(t, [at, at + dur], [1, 0], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  return (
    <path
      d={d}
      pathLength={1}
      fill="none"
      stroke={color}
      strokeWidth={w}
      strokeDasharray="1 1"
      strokeDashoffset={p}
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity={p > 0.995 ? 0 : opacity}
    />
  );
};

export const circlePath = (cx: number, cy: number, r: number) =>
  `M${cx - r} ${cy} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0`;

/** Full-frame SVG layer in 1080×1920 coordinates. */
export const Layer: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({
  children,
  style,
}) => (
  <svg
    viewBox="0 0 1080 1920"
    style={{position: "absolute", inset: 0, width: "100%", height: "100%", ...style}}
  >
    {children}
  </svg>
);

/** Text block that rises in at `at`. Positioned by its horizontal center and top. */
export const Rise: React.FC<{
  t: number;
  at: number;
  top: number;
  size: number;
  color?: string;
  weight?: number;
  out?: number;
  children: React.ReactNode;
}> = ({t, at, top, size, color = C.white, weight = 700, out, children}) => {
  const a = ramp(t, at, 0.55);
  const o = out === undefined ? 1 : 1 - ramp(t, out, 0.35);
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 80,
        right: 80,
        textAlign: "center",
        fontSize: size,
        fontWeight: weight,
        color,
        lineHeight: 1.45,
        opacity: a * o,
        translate: `0 ${(1 - a) * 40}px`,
      }}
    >
      {children}
    </div>
  );
};

/** Keyword pill. `active` fills it yellow. */
export const Pill: React.FC<{
  t: number;
  at: number;
  size?: number;
  active?: boolean;
  dashed?: boolean;
  children: React.ReactNode;
}> = ({t, at, size = 54, active = false, dashed = false, children}) => {
  const a = ramp(t, at, 0.45);
  return (
    <div
      style={{
        display: "inline-block",
        opacity: a,
        translate: `0 ${(1 - a) * 36}px`,
        scale: String(0.9 + 0.1 * a),
        padding: `${size * 0.22}px ${size * 0.62}px`,
        border: `4px ${dashed ? "dashed" : "solid"} ${C.yellow}`,
        borderRadius: size * 0.45,
        background: active ? C.yellow : "rgba(35,31,32,0.9)",
        color: active ? C.charcoal : C.white,
        fontSize: size,
        fontWeight: 700,
        whiteSpace: "nowrap",
        lineHeight: 1.5,
      }}
    >
      {children}
    </div>
  );
};

/** Places children horizontally centered at x (px) with top y. */
export const At: React.FC<{x?: number; y: number; children: React.ReactNode}> = ({
  x = 540,
  y,
  children,
}) => (
  <div style={{position: "absolute", left: x, top: y, transform: "translateX(-50%)"}}>
    {children}
  </div>
);

/** Scene wrapper: crossfades in at `start`, out at `end`. */
export const Scene: React.FC<{
  t: number;
  start: number;
  end: number;
  children: React.ReactNode;
}> = ({t, start, end, children}) => {
  if (t < start - 0.01 || t > end + 0.4) return null;
  const o = Math.min(start === 0 ? 1 : ramp(t, start, 0.35), 1 - ramp(t, end, 0.35));
  return <AbsoluteFill style={{opacity: o}}>{children}</AbsoluteFill>;
};

/** Charcoal background with the diagonal geometric pattern from the storyboard. */
export const Background: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill style={{background: C.charcoal}}>
    <Layer>
      <defs>
        <pattern
          id="diamonds"
          width="72"
          height="72"
          patternUnits="userSpaceOnUse"
          patternTransform={`rotate(35) translate(${t * 12} 0)`}
        >
          <path
            d="M36 0 72 36 36 72 0 36z M36 20l16 16-16 16-16-16z"
            fill="none"
            stroke={C.yellow}
            strokeOpacity={0.09}
            strokeWidth={2}
          />
        </pattern>
        <radialGradient id="vignette" cx="50%" cy="45%" r="75%">
          <stop offset="60%" stopColor="#000" stopOpacity={0} />
          <stop offset="100%" stopColor="#000" stopOpacity={0.45} />
        </radialGradient>
      </defs>
      <path d="M720 0H1080V1920H300Z" fill="url(#diamonds)" />
      <rect width="1080" height="1920" fill="url(#vignette)" />
    </Layer>
  </AbsoluteFill>
);
