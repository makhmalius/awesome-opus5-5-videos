// Classic American comic-book kit: inked panels that slam onto a kraft page, Ben-Day dots, starbursts,
// shout lettering, speed lines and outlined characters. Licensed Envato assets live in
// public/comic-assets/ (git-ignored); everything drawn here is original.
import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  Sequence,
  interpolate,
  staticFile,
  useVideoConfig,
} from "remotion";
import { Video } from "@remotion/media";
import { clamp } from "../enerjino/ui";

export const K = {
  ink: "#111111",
  red: "#E1251B",
  blue: "#1F5FBF",
  sky: "#5EB3E8",
  yellow: "#FFD300",
  orange: "#F28C1B",
  cream: "#FFF4D6",
  skin: "#F6C08B",
  green: "#3AA655",
  grey: "#A7A7A7",
  brick: "#B5543A",
};

const back = Easing.out(Easing.back(2.2));

/** Punchy 0→1 with overshoot. */
export const pop = (t: number, at: number, d = 0.35) =>
  interpolate(t, [at, at + d], [0, 1], { ...clamp, easing: back });
export const lin = (t: number, at: number, d = 0.5) =>
  interpolate(t, [at, at + d], [0, 1], clamp);
export const kf = (t: number, ts: number[], vs: number[]) =>
  interpolate(t, ts, vs, { ...clamp, easing: Easing.inOut(Easing.cubic) });

const dotsBg = (color: string, size = 14, r = 26) => ({
  backgroundImage: `radial-gradient(${color} ${r}%, transparent ${r + 3}%)`,
  backgroundSize: `${size}px ${size}px`,
});

/** Kraft page with a light halftone print texture over everything. */
export const Page: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: "#D9B57E" }}>
    <Img
      src={staticFile("comic-assets/tex/kraft.jpg")}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        opacity: 0.9,
      }}
    />
    {children}
  </AbsoluteFill>
);

export const PrintTexture: React.FC = () => (
  <AbsoluteFill
    style={{ pointerEvents: "none", mixBlendMode: "multiply", opacity: 0.28 }}
  >
    <Img
      src={staticFile("comic-assets/tex/halftone-light.jpg")}
      style={{ width: "100%", height: "100%", objectFit: "cover" }}
    />
  </AbsoluteFill>
);

/** Inked panel that slams in at `at`. Children are positioned in panel-local px. */
export const Panel: React.FC<{
  t: number;
  at: number;
  x: number;
  y: number;
  w: number;
  h: number;
  bg?: string;
  dots?: string;
  rot?: number;
  children?: React.ReactNode;
}> = ({ t, at, x, y, w, h, bg = K.sky, dots, rot = 0, children }) => {
  const a = pop(t, at, 0.32);
  if (a <= 0) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        height: h,
        rotate: `${rot}deg`,
        scale: String(interpolate(a, [0, 1], [1.18, 1])),
        opacity: Math.min(1, a * 3),
        boxShadow: `12px 12px 0 ${K.ink}`,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          overflow: "hidden",
          background: bg,
          border: `10px solid ${K.ink}`,
        }}
      >
        {dots && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: 0.5,
              ...dotsBg(dots),
            }}
          />
        )}
        {children}
      </div>
    </div>
  );
};

/** Full-size SVG layer for a panel's interior drawings (local coordinates). */
export const Ink: React.FC<{
  w: number;
  h: number;
  children: React.ReactNode;
}> = ({ w, h, children }) => (
  <svg
    viewBox={`0 0 ${w} ${h}`}
    style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
  >
    {children}
  </svg>
);

/** Outlined character cut-out; bottom-anchored at (x, bottom). */
export const Char: React.FC<{
  t: number;
  at: number;
  src: string;
  x: number;
  bottom: number;
  h: number;
  flip?: boolean;
}> = ({ t, at, src, x, bottom, h, flip = false }) => {
  const a = pop(t, at, 0.4);
  if (a <= 0) return null;
  const bob = Math.sin(t * 2.2 + x) * 4;
  return (
    <Img
      src={staticFile(`comic-assets/chars/${src}.png`)}
      style={{
        position: "absolute",
        left: x,
        top: bottom - h,
        height: h,
        transformOrigin: "50% 100%",
        scale: `${flip ? -1 : 1} ${interpolate(a, [0, 1], [0.6, 1])}`,
        translate: `0 ${(1 - a) * 60 + bob}px`,
        opacity: Math.min(1, a * 2),
        filter: "drop-shadow(8px 8px 0 rgba(17,17,17,0.85))",
      }}
    />
  );
};

/** Shout / sound-effect lettering. */
export const Shout: React.FC<{
  t: number;
  at: number;
  x: number;
  y: number;
  size: number;
  rot?: number;
  color?: string;
  out?: number;
  children: React.ReactNode;
}> = ({ t, at, x, y, size, rot = -6, color = K.yellow, out, children }) => {
  const a = pop(t, at, 0.3);
  const o = out === undefined ? 1 : 1 - lin(t, out, 0.25);
  if (a <= 0 || o <= 0) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: "translate(-50%, -50%)",
        opacity: o,
      }}
    >
      <div
        style={{
          scale: String(interpolate(a, [0, 1], [2.2, 1])),
          rotate: `${rot}deg`,
          fontSize: size,
          fontWeight: 900,
          color,
          transform: "skewX(-9deg)",
          WebkitTextStroke: `${Math.max(6, size * 0.09)}px ${K.ink}`,
          paintOrder: "stroke fill",
          textShadow: `${size * 0.07}px ${size * 0.07}px 0 ${K.ink}`,
          whiteSpace: "nowrap",
          lineHeight: 1.25,
        }}
      >
        {children}
      </div>
    </div>
  );
};

/** Starburst with lettering inside, centred at (x, y). */
export const Burst: React.FC<{
  t: number;
  at: number;
  x: number;
  y: number;
  r: number;
  color?: string;
  text?: string;
  size?: number;
  textColor?: string;
  rot?: number;
  out?: number;
}> = ({
  t,
  at,
  x,
  y,
  r,
  color = K.yellow,
  text,
  size = 56,
  textColor = K.red,
  rot = -6,
  out,
}) => {
  const a = pop(t, at, 0.3);
  const o = out === undefined ? 1 : 1 - lin(t, out, 0.25);
  if (a <= 0 || o <= 0) return null;
  const n = 14;
  const W = r * 2.7;
  const Hh = r * 2.2;
  const pts = Array.from({ length: n * 2 }, (_, i) => {
    const ang = (i / (n * 2)) * Math.PI * 2;
    const rr = i % 2 ? r * 0.7 : r * (1 + ((i * 37) % 9) / 40);
    return `${W / 2 + Math.cos(ang) * rr * 1.25},${Hh / 2 + Math.sin(ang) * rr}`;
  }).join(" ");
  const wob = Math.sin(t * 9) * 1.5;
  return (
    <div
      style={{
        position: "absolute",
        left: x - W / 2,
        top: y - Hh / 2,
        width: W,
        height: Hh,
        opacity: o,
        scale: String(interpolate(a, [0, 1], [0.2, 1])),
        rotate: `${rot + wob}deg`,
      }}
    >
      <svg
        viewBox={`0 0 ${W} ${Hh}`}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          overflow: "visible",
        }}
      >
        <polygon points={pts} fill={K.ink} transform="translate(12 12)" />
        <polygon
          points={pts}
          fill={color}
          stroke={K.ink}
          strokeWidth={8}
          strokeLinejoin="round"
        />
      </svg>
      {text && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: r * 0.25,
          }}
        >
          <div
            style={{
              fontSize: size,
              fontWeight: 900,
              color: textColor,
              textAlign: "center",
              lineHeight: 1.25,
              transform: "skewX(-8deg)",
              WebkitTextStroke: `${Math.max(4, size * 0.08)}px ${K.ink}`,
              paintOrder: "stroke fill",
            }}
          >
            {text}
          </div>
        </div>
      )}
    </div>
  );
};

/** Yellow narration/label box. */
export const Box: React.FC<{
  t: number;
  at: number;
  x: number;
  y: number;
  size?: number;
  bg?: string;
  rot?: number;
  children: React.ReactNode;
}> = ({ t, at, x, y, size = 40, bg = K.yellow, rot = -2, children }) => {
  const a = pop(t, at, 0.3);
  if (a <= 0) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: "translate(-50%, -50%)",
      }}
    >
      <div
        style={{
          scale: String(interpolate(a, [0, 1], [1.4, 1])),
          opacity: Math.min(1, a * 3),
          rotate: `${rot}deg`,
          background: bg,
          border: `6px solid ${K.ink}`,
          boxShadow: `8px 8px 0 ${K.ink}`,
          padding: `${size * 0.2}px ${size * 0.55}px`,
          fontSize: size,
          fontWeight: 900,
          color: K.ink,
          whiteSpace: "nowrap",
          lineHeight: 1.4,
        }}
      >
        {children}
      </div>
    </div>
  );
};

/** Speech balloon centred at (x, y) with a tail towards (tx, ty) — all panel-local. */
export const Balloon: React.FC<{
  t: number;
  at: number;
  x: number;
  y: number;
  w: number;
  h: number;
  tx: number;
  ty: number;
  size?: number;
  children: React.ReactNode;
}> = ({ t, at, x, y, w, h, tx, ty, size = 64, children }) => {
  const a = pop(t, at, 0.35);
  if (a <= 0) return null;
  const pad = 40;
  return (
    <div
      style={{
        position: "absolute",
        left: Math.min(x - w / 2, tx) - pad,
        top: Math.min(y - h / 2, ty) - pad,
        scale: String(interpolate(a, [0, 1], [0.3, 1])),
        transformOrigin: `${tx - Math.min(x - w / 2, tx) + pad}px ${ty - Math.min(y - h / 2, ty) + pad}px`,
      }}
    >
      {(() => {
        const ox = Math.min(x - w / 2, tx) - pad;
        const oy = Math.min(y - h / 2, ty) - pad;
        const W = Math.max(x + w / 2, tx) - ox + pad;
        const Hh = Math.max(y + h / 2, ty) - oy + pad;
        const cx = x - ox;
        const cy = y - oy;
        return (
          <div style={{ position: "relative", width: W, height: Hh }}>
            <svg
              viewBox={`0 0 ${W} ${Hh}`}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
              }}
            >
              <path
                d={`M${cx - w * 0.12} ${cy + h * 0.35}L${tx - ox} ${ty - oy}L${cx + w * 0.1} ${cy + h * 0.4}Z`}
                fill="#FFF"
                stroke={K.ink}
                strokeWidth={7}
                strokeLinejoin="round"
              />
              <ellipse
                cx={cx}
                cy={cy}
                rx={w / 2}
                ry={h / 2}
                fill="#FFF"
                stroke={K.ink}
                strokeWidth={7}
              />
              <path
                d={`M${cx - w * 0.1} ${cy + h * 0.37}L${cx + w * 0.08} ${cy + h * 0.41}`}
                stroke="#FFF"
                strokeWidth={14}
              />
            </svg>
            <div
              style={{
                position: "absolute",
                left: cx - w / 2,
                top: cy - h / 2,
                width: w,
                height: h,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: size,
                fontWeight: 900,
                color: K.ink,
                textAlign: "center",
                lineHeight: 1.3,
              }}
            >
              {children}
            </div>
          </div>
        );
      })()}
    </div>
  );
};

/** Radiating speed lines (local SVG). */
export const Speed: React.FC<{
  cx: number;
  cy: number;
  t: number;
  n?: number;
  r0?: number;
  r1?: number;
  opacity?: number;
}> = ({ cx, cy, t, n = 30, r0 = 220, r1 = 1500, opacity = 1 }) => (
  <g opacity={opacity}>
    {Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2 + t * 0.15;
      const j = ((i * 53) % 7) / 7;
      return (
        <path
          key={i}
          d={`M${cx + Math.cos(a) * (r0 + j * 60)} ${cy + Math.sin(a) * (r0 + j * 60)}L${cx + Math.cos(a) * r1} ${cy + Math.sin(a) * r1}`}
          stroke={K.ink}
          strokeWidth={4 + (i % 3) * 3}
        />
      );
    })}
  </g>
);

/** Looping comic video (cover-cropped by hand; source is 1080×720). */
export const PanelVideo: React.FC<{ at: number; w: number; h: number }> = ({
  at,
  w,
  h,
}) => {
  const { fps } = useVideoConfig();
  const aspect = 1080 / 720;
  const vh = Math.max(h, w / aspect);
  const vw = vh * aspect;
  return (
    <Sequence from={Math.round(at * fps)} layout="none">
      <Video
        src={staticFile("comic-assets/video/burst.mp4")}
        muted
        style={{
          position: "absolute",
          width: vw,
          height: vh,
          left: (w - vw) / 2,
          top: (h - vh) / 2,
        }}
      />
    </Sequence>
  );
};

// ---------- Drawn props (local SVG coordinates) ----------

export const Factory: React.FC<{
  x: number;
  y: number;
  s?: number;
  smoke?: number;
  t: number;
  stacks?: number;
}> = ({ x, y, s = 1, smoke = 1, t, stacks = 1 }) => (
  <g
    transform={`translate(${x} ${y}) scale(${s})`}
    stroke={K.ink}
    strokeWidth={7}
    strokeLinejoin="round"
  >
    {Array.from({ length: stacks }, (_, k) => {
      const sx = 120 - k * 150;
      return (
        <g key={k}>
          {smoke > 0.02 &&
            [0, 1, 2, 3].map((i) => {
              const ph = (t * 0.45 + i / 4 + k * 0.3) % 1;
              const r = (40 + ph * 70) * (0.25 + 0.75 * smoke);
              return (
                <circle
                  key={i}
                  cx={sx + 35 + ph * 50}
                  cy={-320 - ph * 330 * (0.4 + 0.6 * smoke)}
                  r={r}
                  fill={i % 2 ? "#C4C4C4" : K.grey}
                  opacity={(1 - ph) * (0.4 + 0.6 * smoke)}
                />
              );
            })}
          <rect x={sx} y={-300} width={70} height={300} fill={K.red} />
          <rect x={sx - 8} y={-312} width={86} height={22} fill={K.ink} />
        </g>
      );
    })}
    <path
      d="M-170 0V-160L-90 -220V-160L-10 -220V-160L70 -220V0Z"
      fill="#CFCFCF"
    />
    <rect x={-140} y={-120} width={50} height={50} fill={K.yellow} />
    <rect x={-60} y={-120} width={50} height={50} fill={K.yellow} />
    <rect x={10} y={-120} width={40} height={50} fill={K.yellow} />
  </g>
);

export const Gear: React.FC<{
  x: number;
  y: number;
  r: number;
  angle: number;
  color?: string;
}> = ({ x, y, r, angle, color = K.yellow }) => {
  let d = "";
  for (let i = 0; i < 10; i++) {
    const a0 = (i / 10) * Math.PI * 2;
    const a1 = a0 + Math.PI / 10;
    const p = (a: number, rr: number) =>
      `${(rr * Math.cos(a)).toFixed(1)} ${(rr * Math.sin(a)).toFixed(1)}`;
    d += `${i ? "L" : "M"}${p(a0, r)}L${p(a0 + 0.07, r * 1.25)}L${p(a1 - 0.07, r * 1.25)}L${p(a1, r)}`;
  }
  return (
    <g
      transform={`translate(${x} ${y}) rotate(${angle})`}
      stroke={K.ink}
      strokeWidth={7}
    >
      <path d={d + "Z"} fill={color} />
      <circle r={r * 0.4} fill={K.red} />
      <circle r={r * 0.12} fill={K.ink} />
    </g>
  );
};

export const Pylon: React.FC<{ x: number; y: number; h: number }> = ({
  x,
  y,
  h,
}) => {
  let d = `M${x - 60} ${y}L${x - 12} ${y - h}L${x + 12} ${y - h}L${x + 60} ${y}M${x - 90} ${y - h + 60}H${x + 90}M${x - 70} ${y - h + 130}H${x + 70}`;
  for (let k = 0; k < 4; k++) {
    const y1 = y - (k * h) / 4;
    const y2 = y - ((k + 1) * h) / 4;
    const w1 = 60 - (k * 48) / 4;
    const w2 = 60 - ((k + 1) * 48) / 4;
    d += `M${x - w1} ${y1}L${x + w2} ${y2}M${x + w1} ${y1}L${x - w2} ${y2}`;
  }
  return (
    <path
      d={d}
      fill="none"
      stroke={K.ink}
      strokeWidth={9}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
};

export const Tree: React.FC<{ x: number; y: number; s?: number }> = ({
  x,
  y,
  s = 1,
}) => (
  <g
    transform={`translate(${x} ${y}) scale(${s})`}
    stroke={K.ink}
    strokeWidth={6}
  >
    <rect x={-12} y={-130} width={24} height={130} fill="#8A5A2B" />
    <circle cx={0} cy={-170} r={80} fill={K.green} />
    <circle cx={-30} cy={-190} r={18} fill="#5CC46E" stroke="none" />
  </g>
);

export const Coins: React.FC<{ x: number; y: number; n?: number }> = ({
  x,
  y,
  n = 4,
}) => (
  <g stroke={K.ink} strokeWidth={6}>
    {Array.from({ length: n }, (_, i) => (
      <g key={i}>
        <rect
          x={x - 110}
          y={y - i * 36}
          width={220}
          height={34}
          fill="#E8A800"
        />
        <ellipse cx={x} cy={y - i * 36} rx={110} ry={30} fill={K.yellow} />
      </g>
    ))}
  </g>
);

export const BigArrow: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  p: number;
  color?: string;
  w?: number;
}> = ({ x1, y1, x2, y2, p, color = K.red, w = 46 }) => {
  if (p <= 0) return null;
  const ex = x1 + (x2 - x1) * p;
  const ey = y1 + (y2 - y1) * p;
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const hx = ex - Math.cos(ang) * w * 1.3;
  const hy = ey - Math.sin(ang) * w * 1.3;
  const nx = -Math.sin(ang);
  const ny = Math.cos(ang);
  return (
    <g stroke={K.ink} strokeWidth={8} strokeLinejoin="round">
      <path
        d={`M${x1 + nx * w * 0.35} ${y1 + ny * w * 0.35}L${hx + nx * w * 0.35} ${hy + ny * w * 0.35}L${hx + nx * w} ${hy + ny * w}L${ex} ${ey}L${hx - nx * w} ${hy - ny * w}L${hx - nx * w * 0.35} ${hy - ny * w * 0.35}L${x1 - nx * w * 0.35} ${y1 - ny * w * 0.35}Z`}
        fill={color}
      />
    </g>
  );
};
