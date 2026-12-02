// Collage / paper-cut toolkit for the explainer-style version.
import React from "react";
import {
  AbsoluteFill,
  Img,
  Sequence,
  random,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Video } from "@remotion/media";
import { C, Draw, Layer, circlePath, clamp, ramp } from "../enerjino/ui";
import { interpolate } from "remotion";

export const PAPER = "#ECE4D2";
export const CARD = "#FBF7EC";
export const INK = C.charcoal;
export const STAMP = "#B5402E";

/** Quantize time to `fps` steps for a stop-motion feel. */
export const step = (t: number, fps = 12) => Math.floor(t * fps) / fps;

/** Small per-3-frame wobble, like hand-placed paper. */
export const useJitter = (seed: string, amp = 1.6) => {
  const k = Math.floor(useCurrentFrame() / 3);
  return {
    x: (random(`${seed}x${k}`) - 0.5) * 2 * amp,
    y: (random(`${seed}y${k}`) - 0.5) * 2 * amp,
    r: (random(`${seed}r${k}`) - 0.5) * 0.5,
  };
};

/** Torn-paper polygon (percent coordinates) for clip-path. */
export const torn = (seed: string, n = 16, depth = 1.8) => {
  const pts: [number, number][] = [];
  const r = (i: number, s: string) => random(`${seed}-${s}-${i}`) * depth;
  for (let i = 0; i <= n; i++) pts.push([(i / n) * 100, r(i, "t")]);
  for (let i = 1; i <= n; i++) pts.push([100 - r(i, "r"), (i / n) * 100]);
  for (let i = 1; i <= n; i++) pts.push([100 - (i / n) * 100, 100 - r(i, "b")]);
  for (let i = 1; i < n; i++) pts.push([r(i, "l"), 100 - (i / n) * 100]);
  return `polygon(${pts.map(([x, y]) => `${x.toFixed(2)}% ${y.toFixed(2)}%`).join(",")})`;
};

/** Stepped "slap onto the page" entrance: 0→1. */
export const slap = (t: number, at: number, d = 0.25) => ramp(step(t), at, d);

/** Paper background with fibre texture and soft blotches. */
export const Paper: React.FC<{ color?: string }> = ({ color = PAPER }) => (
  <AbsoluteFill style={{ background: color }}>
    <svg
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      <defs>
        <filter id="fibre" x="0" y="0" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves={3}
            seed={3}
          />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.16  0 0 0 0 0.12  0 0 0 0 0.08  0 0 0 0.11 0"
          />
        </filter>
        <filter id="blotch" x="0" y="0" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.004"
            numOctaves={2}
            seed={7}
          />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.35  0 0 0 0 0.27  0 0 0 0 0.15  0 0 0 0.22 -0.06"
          />
        </filter>
      </defs>
      <rect width="1080" height="1920" filter="url(#blotch)" />
      <rect width="1080" height="1920" filter="url(#fibre)" />
    </svg>
  </AbsoluteFill>
);

/** Film-grain overlay, re-seeded every 2 frames. */
export const Grain: React.FC = () => {
  const seed = Math.floor(useCurrentFrame() / 2) % 40;
  return (
    <AbsoluteFill
      style={{ pointerEvents: "none", mixBlendMode: "multiply", opacity: 0.55 }}
    >
      <svg viewBox="0 0 1080 1920" style={{ width: "100%", height: "100%" }}>
        <filter id={`grain${seed}`}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="1.3"
            numOctaves={1}
            seed={seed}
          />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.16 0"
          />
        </filter>
        <rect width="1080" height="1920" filter={`url(#grain${seed})`} />
      </svg>
    </AbsoluteFill>
  );
};

/** Size/offset that makes a `aspect` (w/h) source cover a bw×bh box. */
const coverBox = (bw: number, bh: number, aspect: number, focusY: number) => {
  if (bw / bh > aspect) {
    const height = bw / aspect;
    return { width: bw, height, left: 0, top: -(height - bh) * focusY };
  }
  const width = bh * aspect;
  return { width, height: bh, top: 0, left: -(width - bw) / 2 };
};

/** Torn photo cutout with white paper border and shadow. */
export const Photo: React.FC<{
  src: string;
  t: number;
  at: number;
  x: number;
  y: number;
  w: number;
  h: number;
  rot?: number;
  seed: string;
  focus?: string; // object-position
  out?: number;
  /** For .mp4 sources: warm monochrome grade so footage matches the tinted photos. */
  tint?: boolean;
  /** For .mp4 sources: seconds to skip at the start of the clip. */
  skip?: number;
  /** For .mp4 sources: vertical crop position, 0 = top, 1 = bottom. */
  focusY?: number;
}> = ({
  src,
  t,
  at,
  x,
  y,
  w,
  h,
  rot = 0,
  seed,
  focus = "center",
  out,
  tint = true,
  skip = 0,
  focusY = 0.5,
}) => {
  const j = useJitter(seed);
  const { fps } = useVideoConfig();
  const a = slap(t, at);
  if (a <= 0) return null;
  const o = out === undefined ? 1 : 1 - slap(t, out, 0.2);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        height: h,
        rotate: `${rot + j.r}deg`,
        translate: `${j.x}px ${j.y + (1 - a) * -30}px`,
        scale: String(interpolate(a, [0, 1], [1.12, 1])),
        opacity: Math.min(1, a * 2) * o,
        filter: "drop-shadow(0 16px 18px rgba(35,31,32,0.35))",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#FFFDF8",
          clipPath: torn(seed),
          padding: 14,
        }}
      >
        {src.endsWith(".mp4") ? (
          // The media Video renders without object-fit support, so cover-crop by hand (clips are 9:16).
          <div
            style={{
              position: "relative",
              width: "100%",
              height: "100%",
              overflow: "hidden",
            }}
          >
            <Sequence from={Math.round(at * fps)} layout="none">
              <Video
                src={staticFile(src)}
                muted
                trimBefore={Math.round(skip * fps)}
                style={{
                  position: "absolute",
                  ...coverBox(w - 28, h - 28, 9 / 16, focusY),
                  filter: tint
                    ? "grayscale(1) sepia(0.22) contrast(1.18) brightness(0.96)"
                    : "saturate(0.9) contrast(1.05)",
                }}
              />
            </Sequence>
          </div>
        ) : (
          <Img
            src={staticFile(src)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: focus,
              display: "block",
            }}
          />
        )}
      </div>
    </div>
  );
};

/** Tape label (centered on x), slapped on at `at`. */
export const Tape: React.FC<{
  t: number;
  at: number;
  x: number;
  y: number;
  rot?: number;
  size?: number;
  bg?: string;
  color?: string;
  seed: string;
  children: React.ReactNode;
}> = ({
  t,
  at,
  x,
  y,
  rot = 0,
  size = 58,
  bg = C.yellow,
  color = INK,
  seed,
  children,
}) => {
  const j = useJitter(seed, 1.2);
  const a = slap(t, at, 0.17);
  if (a <= 0) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: "translateX(-50%)",
      }}
    >
      <div
        style={{
          rotate: `${rot + j.r}deg`,
          translate: `${j.x}px ${j.y}px`,
          scale: String(interpolate(a, [0, 1], [1.35, 1])),
          opacity: Math.min(1, a * 2),
          background: bg,
          color,
          fontSize: size,
          fontWeight: 900,
          lineHeight: 1.35,
          padding: `${size * 0.12}px ${size * 0.45}px`,
          whiteSpace: "nowrap",
          clipPath: torn(seed, 8, 2.5),
          filter: "drop-shadow(0 6px 6px rgba(35,31,32,0.25))",
        }}
      >
        {children}
      </div>
    </div>
  );
};

/** Rubber stamp. */
export const Stamp: React.FC<{
  t: number;
  at: number;
  y: number;
  rot?: number;
  size?: number;
  children: React.ReactNode;
}> = ({ t, at, y, rot = -7, size = 46, children }) => {
  const a = ramp(step(t, 24), at, 0.15);
  if (a <= 0) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: y,
        textAlign: "center",
      }}
    >
      <div
        style={{
          display: "inline-block",
          rotate: `${rot}deg`,
          scale: String(interpolate(a, [0, 1], [1.7, 1])),
          opacity: interpolate(a, [0, 0.4, 1], [0, 1, 0.88], clamp),
          border: `6px solid ${STAMP}`,
          borderRadius: 12,
          color: STAMP,
          fontSize: size,
          fontWeight: 900,
          padding: "6px 26px",
          lineHeight: 1.45,
        }}
      >
        {children}
      </div>
    </div>
  );
};

/** Paper card (note, certificate, coupon). */
export const Note: React.FC<{
  t: number;
  at: number;
  x: number;
  y: number;
  w: number;
  h: number;
  rot?: number;
  seed: string;
  dashed?: boolean;
  tape?: boolean;
  bg?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({
  t,
  at,
  x,
  y,
  w,
  h,
  rot = 0,
  seed,
  dashed = false,
  tape = false,
  bg = CARD,
  style,
  children,
}) => {
  const j = useJitter(seed, 1.2);
  const a = slap(t, at);
  if (a <= 0) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        height: h,
        rotate: `${rot + j.r}deg`,
        translate: `${j.x}px ${j.y + (1 - a) * -30}px`,
        scale: String(interpolate(a, [0, 1], [1.1, 1])),
        opacity: Math.min(1, a * 2),
        filter: dashed
          ? "none"
          : "drop-shadow(0 14px 14px rgba(35,31,32,0.28))",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          background: dashed ? "rgba(251,247,236,0.5)" : bg,
          border: dashed ? `5px dashed ${INK}` : "none",
          borderRadius: dashed ? 18 : 4,
          ...style,
        }}
      >
        {children}
      </div>
      {tape && (
        <div
          style={{
            position: "absolute",
            top: -22,
            left: "50%",
            width: 150,
            height: 44,
            translate: "-50% 0",
            rotate: "-4deg",
            background: "rgba(255,211,0,0.72)",
          }}
        />
      )}
    </div>
  );
};

/** Wobbly hand-drawn arrow path from (x1,y1) to (x2,y2). */
export const arrowPath = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  bend = 30,
) => {
  const mx = (x1 + x2) / 2 + bend;
  const my = (y1 + y2) / 2;
  const ang = Math.atan2(y2 - my, x2 - mx);
  const hl = 34;
  const a1 = ang + Math.PI * 0.82;
  const a2 = ang - Math.PI * 0.82;
  return `M${x1} ${y1}Q${mx} ${my} ${x2} ${y2}M${x2} ${y2}L${x2 + hl * Math.cos(a1)} ${y2 + hl * Math.sin(a1)}M${x2} ${y2}L${x2 + hl * Math.cos(a2)} ${y2 + hl * Math.sin(a2)}`;
};

/** Hand-drawn loop (scribbled circle) around (cx, cy). */
export const loopPath = (cx: number, cy: number, rx: number, ry: number) =>
  `M${cx + rx * 0.9} ${cy - ry * 0.35}C${cx + rx * 1.05} ${cy + ry * 0.9} ${cx - rx * 1.1} ${cy + ry * 1.05} ${cx - rx} ${cy}` +
  `C${cx - rx * 0.95} ${cy - ry * 1.1} ${cx + rx * 1.05} ${cy - ry * 1.15} ${cx + rx * 1.02} ${cy + ry * 0.15}`;

/** White sheet that slides up over the scene and reveals the Enerjino logo (series end card). */
export const LogoSheet: React.FC<{ t: number; at: number }> = ({ t, at }) => {
  const sheet = ramp(step(t, 15), at, 0.4);
  if (sheet <= 0) return null;
  const W = 620;
  const s = W / 1389;
  const left = (1080 - W) / 2;
  const top = 470;
  const eIn = ramp(t, at + 0.8, 0.9);
  const textIn = ramp(t, at + 1.4, 0.7);
  return (
    <AbsoluteFill
      style={{
        translate: `0 ${(1 - sheet) * 1950}px`,
        background: "#FFFFFF",
        boxShadow: "0 -30px 60px rgba(35,31,32,0.3)",
      }}
    >
      <Layer>
        <Draw
          d={circlePath(left + 694 * s, top + 694 * s, 683 * s)}
          t={t}
          at={at + 0.45}
          dur={0.9}
          w={22 * s}
        />
      </Layer>
      <div
        style={{
          position: "absolute",
          left,
          top,
          width: W,
          clipPath: `inset(0 ${(1 - eIn) * 100}% 0 0)`,
        }}
      >
        <Img
          src={staticFile("logo/logo-vertical.png")}
          style={{
            width: W,
            display: "block",
            clipPath: `circle(296px at ${694 * s}px ${694 * s}px)`,
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          left,
          top,
          width: W,
          opacity: textIn,
          translate: `0 ${(1 - textIn) * 30}px`,
        }}
      >
        <Img
          src={staticFile("logo/logo-vertical.png")}
          style={{
            width: W,
            display: "block",
            clipPath: `inset(${1530 * s}px 0 0 0)`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

/** Series subtitle bar (charcoal with a yellow underline). */
export const Captions: React.FC<{
  t: number;
  captions: { from: number; to: number; text: string }[];
  theme?: { bg: string; fg: string; accent: string };
}> = ({
  t,
  captions,
  theme = { bg: INK, fg: "#FFFDF8", accent: C.yellow },
}) => {
  const c = captions.find((x) => t >= x.from - 0.05 && t < x.to + 0.15);
  if (!c) return null;
  const o = Math.min(ramp(t, c.from - 0.05, 0.12), 1 - ramp(t, c.to, 0.12));
  return (
    <div
      style={{
        position: "absolute",
        left: 90,
        right: 90,
        top: 1450,
        textAlign: "center",
        opacity: o,
      }}
    >
      <div
        style={{
          display: "inline-block",
          maxWidth: 900,
          background: theme.bg,
          color: theme.fg,
          fontSize: 46,
          fontWeight: 500,
          lineHeight: 1.65,
          padding: "12px 30px",
          borderBottom: `6px solid ${theme.accent}`,
          textWrap: "balance",
        }}
      >
        {c.text}
      </div>
    </div>
  );
};
