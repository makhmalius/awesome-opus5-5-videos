// Style test: classic American comic-book look (bold ink, Ben-Day dots, flat primaries,
// caption boxes, balloons, starbursts). Original drawings; still frames only for review.
import React from "react";
import {AbsoluteFill} from "remotion";
import {fontFamily} from "../enerjino/ui";

const K = {
  ink: "#111111",
  red: "#E1251B",
  blue: "#1F5FBF",
  sky: "#5EB3E8",
  yellow: "#FFD300",
  cream: "#FFF4D6",
  skin: "#F6C08B",
  green: "#3AA655",
  grey: "#9A9A9A",
  paper: "#F3E7C7",
};

const Dots: React.FC<{id: string; color: string; size?: number; r?: number}> = ({id, color, size = 14, r = 3.2}) => (
  <pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse" patternTransform="rotate(20)">
    <circle cx={size / 2} cy={size / 2} r={r} fill={color} />
  </pattern>
);

const Defs: React.FC = () => (
  <defs>
    <Dots id="dRed" color={K.red} />
    <Dots id="dBlue" color={K.blue} />
    <Dots id="dYellow" color="#E8A800" />
    <Dots id="dInk" color={K.ink} r={2.4} />
    <Dots id="dSky" color="#2C86C8" size={16} r={4} />
  </defs>
);

/** Comic panel with thick border; children in panel-local coords. */
const Panel: React.FC<{x: number; y: number; w: number; h: number; bg?: string; dots?: string; rot?: number; children?: React.ReactNode}> = ({x, y, w, h, bg = K.sky, dots, rot = 0, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot} ${w / 2} ${h / 2})`}>
    <clipPath id={`c${x}${y}`}>
      <rect width={w} height={h} />
    </clipPath>
    <g clipPath={`url(#c${x}${y})`}>
      <rect width={w} height={h} fill={bg} />
      {dots && <rect width={w} height={h} fill={`url(#${dots})`} opacity={0.55} />}
      {children}
    </g>
    <rect width={w} height={h} fill="none" stroke={K.ink} strokeWidth={10} />
  </g>
);

/** Yellow narration box. */
const Caption: React.FC<{x: number; y: number; w: number; children: React.ReactNode; size?: number}> = ({x, y, w, children, size = 40}) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: w,
      background: K.yellow,
      border: `6px solid ${K.ink}`,
      boxShadow: `8px 8px 0 ${K.ink}`,
      padding: "14px 22px",
      fontSize: size,
      fontWeight: 900,
      color: K.ink,
      lineHeight: 1.45,
      textAlign: "right",
    }}
  >
    {children}
  </div>
);

/** Speech balloon with a tail pointing to (tx, ty) (absolute coords). */
const Balloon: React.FC<{x: number; y: number; w: number; h: number; tx: number; ty: number; children: React.ReactNode; size?: number}> = ({x, y, w, h, tx, ty, children, size = 54}) => (
  <>
    <svg viewBox="0 0 1080 1920" style={{position: "absolute", inset: 0, width: "100%", height: "100%"}}>
      <path d={`M${x + w * 0.4} ${y + h * 0.8}L${tx} ${ty}L${x + w * 0.6} ${y + h * 0.85}Z`} fill="#FFF" stroke={K.ink} strokeWidth={7} strokeLinejoin="round" />
      <ellipse cx={x + w / 2} cy={y + h / 2} rx={w / 2} ry={h / 2} fill="#FFF" stroke={K.ink} strokeWidth={7} />
      <path d={`M${x + w * 0.42} ${y + h * 0.82}L${x + w * 0.58} ${y + h * 0.86}`} stroke="#FFF" strokeWidth={12} />
    </svg>
    <div style={{position: "absolute", left: x, top: y, width: w, height: h, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size, fontWeight: 900, color: K.ink, textAlign: "center", lineHeight: 1.3}}>
      {children}
    </div>
  </>
);

/** Starburst ("POW" shape) with lettering. */
const Burst: React.FC<{x: number; y: number; r: number; color?: string; children: React.ReactNode; size?: number; rot?: number}> = ({x, y, r, color = K.yellow, children, size = 70, rot = -8}) => {
  const n = 14;
  const pts = Array.from({length: n * 2}, (_, i) => {
    const a = (i / (n * 2)) * Math.PI * 2;
    const rr = i % 2 ? r * 0.68 : r * (1 + ((i * 37) % 9) / 40);
    return `${x + Math.cos(a) * rr * 1.25},${y + Math.sin(a) * rr}`;
  }).join(" ");
  return (
    <>
      <svg viewBox="0 0 1080 1920" style={{position: "absolute", inset: 0, width: "100%", height: "100%"}}>
        <polygon points={pts} fill={K.red} stroke={K.ink} strokeWidth={8} transform="translate(10 10)" />
        <polygon points={pts} fill={color} stroke={K.ink} strokeWidth={8} />
      </svg>
      <div style={{position: "absolute", left: x - r * 1.2, top: y - r * 0.6, width: r * 2.4, height: r * 1.2, display: "flex", alignItems: "center", justifyContent: "center"}}>
        <Sfx size={size} rot={rot}>{children}</Sfx>
      </div>
    </>
  );
};

/** Sound-effect / shout lettering: heavy, skewed, outlined. */
const Sfx: React.FC<{size: number; rot?: number; color?: string; children: React.ReactNode}> = ({size, rot = -8, color = K.red, children}) => (
  <div
    style={{
      fontSize: size,
      fontWeight: 900,
      color,
      rotate: `${rot}deg`,
      transform: "skewX(-10deg)",
      WebkitTextStroke: `${size * 0.08}px ${K.ink}`,
      paintOrder: "stroke fill",
      textShadow: `${size * 0.06}px ${size * 0.06}px 0 ${K.ink}`,
      whiteSpace: "nowrap",
      lineHeight: 1.2,
    }}
  >
    {children}
  </div>
);

const Speed: React.FC<{cx: number; cy: number; n?: number; r0?: number; r1?: number}> = ({cx, cy, n = 28, r0 = 260, r1 = 900}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const a = (i / n) * Math.PI * 2;
      return <path key={i} d={`M${cx + Math.cos(a) * r0} ${cy + Math.sin(a) * r0}L${cx + Math.cos(a) * r1} ${cy + Math.sin(a) * r1}`} stroke={K.ink} strokeWidth={4 + (i % 3) * 3} />;
    })}
  </g>
);

/** Original character: plant engineer with a hard hat. */
const Engineer: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={K.ink} strokeWidth={6} strokeLinejoin="round">
    <path d="M-110 260C-110 140 -70 90 0 90S110 140 110 260Z" fill={K.blue} />
    <rect x={-110} y={170} width={220} height={90} fill="url(#dBlue)" stroke="none" opacity={0.6} />
    <path d="M-40 92L0 150L40 92" fill={K.cream} />
    <path d="M-62 -10C-62 -70 -35 -95 0 -95S62 -70 62 -10C62 45 35 75 0 75S-62 45 -62 -10Z" fill={K.skin} />
    <path d="M-62 5C-62 30 -50 55 -30 65" fill="none" />
    <path d="M-70 -35C-70 -95 -38 -125 0 -125S70 -95 70 -35Z" fill={K.yellow} />
    <path d="M-95 -35H95" strokeWidth={10} />
    <rect x={-12} y={-122} width={24} height={50} fill="#FFE14D" />
    <circle cx={-24} cy={-8} r={7} fill={K.ink} />
    <circle cx={24} cy={-8} r={7} fill={K.ink} />
    <path d="M-38 -26L-12 -22M38 -26L12 -22" />
    <path d="M-22 32Q0 48 22 32" fill="none" />
    <path d="M90 140L170 40" strokeWidth={34} stroke={K.ink} strokeLinecap="round" />
    <path d="M90 140L170 40" strokeWidth={22} stroke={K.blue} strokeLinecap="round" />
    <circle cx={175} cy={32} r={26} fill={K.skin} />
  </g>
);

const Factory: React.FC<{x: number; y: number; s?: number; smoke?: number}> = ({x, y, s = 1, smoke = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={K.ink} strokeWidth={7} strokeLinejoin="round">
    {smoke > 0 &&
      [0, 1, 2, 3].map((i) => (
        <circle key={i} cx={150 + i * 40} cy={-330 - i * 70} r={(50 + i * 22) * smoke} fill={i % 2 ? "#BDBDBD" : K.grey} />
      ))}
    <rect x={120} y={-300} width={70} height={300} fill={K.red} />
    <rect x={120} y={-300} width={70} height={300} fill="url(#dInk)" stroke="none" opacity={0.25} />
    <path d="M-160 0V-160L-80 -220V-160L0 -220V-160L80 -220V0Z" fill="#C9C9C9" />
    <path d="M-160 0V-160L-80 -220V-160L0 -220V-160L80 -220V0Z" fill="url(#dInk)" stroke="none" opacity={0.3} />
    <rect x={-130} y={-120} width={50} height={50} fill={K.yellow} />
    <rect x={-50} y={-120} width={50} height={50} fill={K.yellow} />
    <rect x={20} y={-120} width={40} height={50} fill={K.yellow} />
  </g>
);

const Gear: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => {
  let d = "";
  for (let i = 0; i < 10; i++) {
    const a0 = (i / 10) * Math.PI * 2;
    const a1 = a0 + Math.PI / 10;
    const p = (a: number, rr: number) => `${x + rr * Math.cos(a)} ${y + rr * Math.sin(a)}`;
    d += `${i ? "L" : "M"}${p(a0, r)}L${p(a0 + 0.07, r * 1.25)}L${p(a1 - 0.07, r * 1.25)}L${p(a1, r)}`;
  }
  return (
    <g stroke={K.ink} strokeWidth={7}>
      <path d={d + "Z"} fill={K.yellow} />
      <circle cx={x} cy={y} r={r * 0.4} fill={K.red} />
    </g>
  );
};

const Page: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{background: K.paper, fontFamily, direction: "rtl"}}>{children}</AbsoluteFill>
);

// Frame A — hook: the chimney, and far away a better machine
const FrameA: React.FC = () => (
  <Page>
    <svg viewBox="0 0 1080 1920" style={{position: "absolute", inset: 0}}>
      <Defs />
      <Panel x={40} y={60} w={1000} h={900} bg={K.sky} dots="dSky">
        <rect y={720} width={1000} height={180} fill={K.green} />
        <rect y={720} width={1000} height={180} fill="url(#dInk)" opacity={0.15} />
        <Factory x={380} y={760} s={1.25} smoke={0.75} />
      </Panel>
      <Panel x={60} y={1000} w={600} h={420} bg="#FFE9A8" dots="dYellow" rot={-2}>
        <rect y={330} width={600} height={90} fill={K.green} />
        <Gear x={300} y={200} r={100} />
        <Speed cx={300} cy={200} n={20} r0={150} r1={500} />
      </Panel>
      <Panel x={690} y={1020} w={340} h={400} bg={K.red} dots="dRed" rot={2}>
        <Engineer x={170} y={190} s={0.8} />
      </Panel>
    </svg>
    <Caption x={70} y={90} w={620} size={40}>
      برای کمترشدن دودِ این دودکش…
    </Caption>
    <Caption x={300} y={1450} w={720} size={38}>
      …شاید لازم باشه کیلومترها دورتر، یک دستگاه بهتر کار کنه.
    </Caption>
    <div style={{position: "absolute", left: 640, top: 420}}>
      <Sfx size={110} rot={10} color="#FFFFFF">پـــــف!</Sfx>
    </div>
  </Page>
);

// Frame B — "How?!" with the engineer, less power and gas
const FrameB: React.FC = () => (
  <Page>
    <svg viewBox="0 0 1080 1920" style={{position: "absolute", inset: 0}}>
      <Defs />
      <Panel x={40} y={60} w={1000} h={1360} bg={K.yellow} dots="dYellow">
        <Speed cx={500} cy={700} n={36} r0={330} r1={1400} />
        <Engineer x={500} y={820} s={1.9} />
      </Panel>
    </svg>
    <Balloon x={120} y={110} w={560} h={300} tx={430} ty={560} size={74}>
      می‌گی چطور؟!
    </Balloon>
    <Burst x={260} y={1180} r={150} size={58} rot={-10}>
      برق کمتر!
    </Burst>
    <Burst x={800} y={1150} r={150} color={K.sky} size={58} rot={8}>
      گاز کمتر!
    </Burst>
    <Caption x={80} y={1470} w={920} size={38}>
      یک کارخونه یا ساختمون رو تصور کن که با بهینه‌کردن تجهیزاتش، همون کار رو با برق و گاز کمتری انجام می‌ده.
    </Caption>
  </Page>
);

// Frame C — results strip: lower cost, lower emissions, cleaner air
const FrameC: React.FC = () => (
  <Page>
    <svg viewBox="0 0 1080 1920" style={{position: "absolute", inset: 0}}>
      <Defs />
      <Panel x={40} y={60} w={1000} h={420} bg={K.red} dots="dRed">
        {[0, 1, 2].map((i) => (
          <g key={i} stroke={K.ink} strokeWidth={6}>
            <ellipse cx={680 - i * 30} cy={300 - i * 40} rx={110} ry={34} fill={K.yellow} />
            <rect x={570 - i * 30} y={300 - i * 40} width={220} height={30} fill="#E8A800" />
          </g>
        ))}
        <path d="M200 120L200 330M150 280L200 340L250 280" stroke={K.ink} strokeWidth={22} fill="none" strokeLinecap="round" />
        <path d="M200 120L200 330M150 280L200 340L250 280" stroke="#FFF" strokeWidth={10} fill="none" strokeLinecap="round" />
      </Panel>
      <Panel x={40} y={510} w={1000} h={420} bg="#BFBFBF" dots="dInk">
        <rect y={340} width={1000} height={80} fill={K.green} />
        <Factory x={260} y={350} s={0.9} smoke={0.35} />
      </Panel>
      <Panel x={40} y={960} w={1000} h={460} bg={K.sky} dots="dSky">
        <rect y={360} width={1000} height={100} fill={K.green} />
        {[150, 330, 820].map((x) => (
          <g key={x} stroke={K.ink} strokeWidth={6}>
            <rect x={x - 12} y={240} width={24} height={130} fill="#8A5A2B" />
            <circle cx={x} cy={210} r={80} fill={K.green} />
          </g>
        ))}
        <circle cx={130} cy={110} r={60} fill={K.yellow} stroke={K.ink} strokeWidth={7} />
      </Panel>
    </svg>
    <div style={{position: "absolute", right: 90, top: 150}}><Sfx size={92} color={K.yellow} rot={-6}>هزینهٔ کمتر!</Sfx></div>
    <div style={{position: "absolute", right: 90, top: 560}}><Sfx size={80} color="#FFFFFF" rot={5}>انتشار کمتر!</Sfx></div>
    <div style={{position: "absolute", right: 80, top: 1010}}><Sfx size={90} color={K.yellow} rot={-5}>هوای پاک‌تر!</Sfx></div>
    <Caption x={80} y={1470} w={920} size={38}>
      نتیجه؟ هزینه‌ی کمتر، انتشار کمترِ آلاینده‌ها و گازهای گلخونه‌ای، و یک قدم به سمت هوای پاک‌تر.
    </Caption>
  </Page>
);

// Frame D — one arrow, two targets
const FrameD: React.FC = () => (
  <Page>
    <svg viewBox="0 0 1080 1920" style={{position: "absolute", inset: 0}}>
      <Defs />
      <Panel x={40} y={60} w={1000} h={1360} bg={K.sky} dots="dSky">
        <rect y={1050} width={1000} height={310} fill={K.green} />
        {[
          {x: 560, y: 760},
          {x: 220, y: 520},
        ].map((tg, i) => (
          <g key={i} stroke={K.ink} strokeWidth={7}>
            <rect x={tg.x - 10} y={tg.y + 90} width={20} height={1050 - tg.y - 90} fill="#8A5A2B" />
            {[100, 72, 44, 18].map((r, k) => (
              <circle key={r} cx={tg.x} cy={tg.y} r={r} fill={[K.cream, K.blue, K.cream, K.red][k]} />
            ))}
          </g>
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M${960 - i * 8} ${1020 + i * 22}L${640 + i * 10} ${800 + i * 22}`} stroke={K.ink} strokeWidth={5} />
        ))}
        <g stroke={K.ink} strokeWidth={9} strokeLinecap="round">
          <path d="M120 450L700 860" />
          <path d="M120 450l40 0M120 450l20 34" />
        </g>
      </Panel>
    </svg>
    <Burst x={540} y={260} r={200} size={78} rot={-6}>
      با یک تیر، دو نشان!
    </Burst>
    <Caption x={420} y={900} w={560} size={36}>
      هم محیط زیست سالم‌تر…
    </Caption>
    <Caption x={80} y={660} w={420} size={36}>
      …هم فرصت کسب بازدهی.
    </Caption>
    <div style={{position: "absolute", left: 520, top: 680}}><Sfx size={70} rot={12} color={K.yellow}>تَق!</Sfx></div>
    <div style={{position: "absolute", left: 170, top: 420}}><Sfx size={70} rot={-12} color={K.yellow}>تَق!</Sfx></div>
  </Page>
);

const FRAMES = [FrameA, FrameB, FrameC, FrameD];

/** Renders one style frame; pick with the `frameIndex` prop. */
export const ComicStyleFrames: React.FC<{frameIndex: number}> = ({frameIndex}) => {
  const F = FRAMES[frameIndex % FRAMES.length];
  return <F />;
};
