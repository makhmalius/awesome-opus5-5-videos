// Episode 2 scenes. Built only from the shared series kit so every episode looks the same.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { ICONS } from "../enerjino/art";
import { C, Draw, Layer, circlePath } from "../enerjino/ui";
import {
  INK,
  Note,
  Photo,
  STAMP,
  Stamp,
  Tape,
  arrowPath,
  loopPath,
  slap,
} from "../vox/kit";
import { Line, Mark } from "../vox/scenes";

type P = { t: number };

const fa = (n: number) => n.toLocaleString("fa-IR");

/** Small heading/body text placed inside a Note. */
const NoteText: React.FC<{
  top: number;
  size: number;
  weight?: number;
  color?: string;
  children: React.ReactNode;
}> = ({ top, size, weight = 900, color = INK, children }) => (
  <div
    style={{
      position: "absolute",
      top,
      left: 20,
      right: 20,
      textAlign: "center",
      fontSize: size,
      fontWeight: weight,
      color,
      lineHeight: 1.4,
    }}
  >
    {children}
  </div>
);

const GRAPH_PAPER: React.CSSProperties = {
  backgroundColor: "#FBF8EF",
  backgroundImage:
    "linear-gradient(rgba(60,110,160,0.18) 2px, transparent 2px), linear-gradient(90deg, rgba(60,110,160,0.18) 2px, transparent 2px)",
  backgroundSize: "60px 60px",
};

const LINED_PAPER: React.CSSProperties = {
  backgroundColor: "#FBF8EF",
  backgroundImage:
    "linear-gradient(rgba(60,110,160,0.22) 2px, transparent 2px)",
  backgroundSize: "100% 90px",
  backgroundPosition: "0 60px",
  borderRight: "4px solid rgba(181,64,46,0.5)",
};

const gearPath = (cx: number, cy: number, r: number, teeth = 8) => {
  let d = "";
  for (let i = 0; i < teeth; i++) {
    const a0 = (i / teeth) * Math.PI * 2;
    const a1 = a0 + (Math.PI * 2) / teeth / 2;
    const p = (a: number, rr: number) =>
      `${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)}`;
    d += `${i === 0 ? "M" : "L"}${p(a0, r)}L${p(a0, r * 1.25)}L${p(a1, r * 1.25)}L${p(a1, r)}`;
  }
  return d + "Z" + circlePath(cx, cy, r * 0.4);
};

// 1 · A hot afternoon in Tir, demand nears its peak (0–6.1)
export const HeatScene: React.FC<P> = ({ t }) => {
  const rays = Array.from({ length: 8 }, (_, i) => {
    const a = (i / 8) * Math.PI * 2;
    return `M${190 + 70 * Math.cos(a)} ${250 + 70 * Math.sin(a)}L${190 + 100 * Math.cos(a)} ${250 + 100 * Math.sin(a)}`;
  }).join("");
  const ticks = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2;
    return `M${200 + 130 * Math.cos(a)} ${200 + 130 * Math.sin(a)}L${200 + 150 * Math.cos(a)} ${200 + 150 * Math.sin(a)}`;
  }).join("");
  return (
    <AbsoluteFill>
      {/* Clock at 2 o'clock */}
      <Note
        t={t}
        at={0.0}
        x={570}
        y={230}
        w={400}
        h={400}
        rot={3}
        seed="e2-clock"
        tape
      >
        <svg viewBox="0 0 400 400" style={{ width: "100%", height: "100%" }}>
          <Draw
            d={circlePath(200, 200, 160)}
            t={t}
            at={0.1}
            dur={0.6}
            w={8}
            color={INK}
          />
          <Draw d={ticks} t={t} at={0.4} dur={0.4} w={6} color={INK} />
          <Draw
            d="M200 200L200 85"
            t={t}
            at={0.7}
            dur={0.3}
            w={9}
            color={INK}
          />
          <Draw
            d={`M200 200L${200 + 85 * Math.cos(-Math.PI / 6)} ${200 + 85 * Math.sin(-Math.PI / 6)}`}
            t={t}
            at={0.85}
            dur={0.3}
            w={12}
            color={STAMP}
          />
        </svg>
      </Note>
      <Tape t={t} at={0.9} x={770} y={600} rot={-4} seed="e2-t14" size={64}>
        {fa(14)}:{fa(0).padStart(2, fa(0))}
      </Tape>
      {/* Calendar page: Tir, with a sun */}
      <Note
        t={t}
        at={1.9}
        x={110}
        y={250}
        w={380}
        h={420}
        rot={-4}
        seed="e2-cal"
      >
        <div
          style={{
            height: 90,
            background: STAMP,
            color: "#FFFDF8",
            fontSize: 58,
            fontWeight: 900,
            textAlign: "center",
            lineHeight: "90px",
          }}
        >
          تیر
        </div>
        <svg viewBox="0 0 380 330" style={{ width: "100%", height: 330 }}>
          <Draw
            d={circlePath(190, 165, 55)}
            t={t}
            at={2.4}
            dur={0.4}
            w={7}
            color={INK}
          />
          <g transform="translate(0 -85)">
            <Draw d={rays} t={t} at={2.6} dur={0.4} w={6} color={INK} />
          </g>
        </svg>
      </Note>
      {/* Demand curve reaching the peak */}
      <Note
        t={t}
        at={3.5}
        x={100}
        y={760}
        w={880}
        h={560}
        rot={-1}
        seed="e2-demand"
        tape
        style={GRAPH_PAPER}
      >
        <NoteText top={24} size={44}>
          مصرف برق
        </NoteText>
        <svg
          viewBox="0 0 880 560"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
          }}
        >
          <Draw
            d="M80 110V490H820"
            t={t}
            at={3.55}
            dur={0.5}
            w={6}
            color={INK}
          />
          <Draw
            d="M100 440C220 430 300 400 380 330S560 160 650 150S760 190 800 230"
            t={t}
            at={3.7}
            dur={1.6}
            w={10}
            color={INK}
          />
          <Draw d="M100 150H820" t={t} at={4.6} dur={0.4} w={4} color={STAMP} />
          <Draw
            d={loopPath(650, 150, 60, 45)}
            t={t}
            at={5.0}
            dur={0.45}
            w={6}
            color={STAMP}
          />
        </svg>
      </Note>
      <Tape t={t} at={4.74} x={740} y={830} rot={5} seed="e2-peak" size={60}>
        اوج
      </Tape>
    </AbsoluteFill>
  );
};

// 2 · A factory optimises its equipment and cuts part of its use (6.1–14.3)
export const FactoryScene: React.FC<P> = ({ t }) => {
  const before = 300;
  // The "after" bar shrinks to show the reduced consumption
  const after = before * (1 - 0.45 * slap(t, 12.2, 1.2));
  return (
    <AbsoluteFill>
      <Line t={t} at={6.26} top={200} size={80}>
        حالا{" "}
        <Mark t={t} at={6.5}>
          تصور کن
        </Mark>
        …
      </Line>
      <Photo
        src="photos/tanks.jpg"
        t={t}
        at={8.62}
        x={90}
        y={350}
        w={900}
        h={560}
        rot={2}
        seed="e2-tanks"
      />
      <Layer>
        <Draw d={gearPath(820, 470, 55, 9)} t={t} at={9.36} dur={0.6} w={7} />
        <Draw d={gearPath(905, 560, 38, 7)} t={t} at={9.55} dur={0.5} w={6} />
      </Layer>
      <Tape t={t} at={9.5} x={540} y={860} rot={-3} seed="e2-opt" size={56}>
        بهینه‌سازی تجهیزات
      </Tape>
      <Note
        t={t}
        at={11.38}
        x={250}
        y={990}
        w={580}
        h={400}
        rot={-2}
        seed="e2-bars"
        style={GRAPH_PAPER}
      >
        <svg viewBox="0 0 580 400" style={{ width: "100%", height: "100%" }}>
          <path d="M60 340H520" stroke={INK} strokeWidth={6} />
          <rect
            x={360}
            y={340 - before * 0.85}
            width={110}
            height={before * 0.85}
            fill={INK}
            opacity={slap(t, 11.5, 0.3)}
          />
          <rect
            x={120}
            y={340 - after * 0.85}
            width={110}
            height={after * 0.85}
            fill={C.yellow}
            stroke={INK}
            strokeWidth={5}
            opacity={slap(t, 11.8, 0.3)}
          />
          <Draw
            d={arrowPath(300, 70, 250, 190, 30)}
            t={t}
            at={12.4}
            dur={0.5}
            w={7}
            color={STAMP}
          />
          <text
            x={415}
            y={385}
            textAnchor="middle"
            fontSize={36}
            fontWeight={900}
            fill={INK}
          >
            قبل
          </text>
          <text
            x={175}
            y={385}
            textAnchor="middle"
            fontSize={36}
            fontWeight={900}
            fill={INK}
          >
            بعد
          </text>
        </svg>
      </Note>
    </AbsoluteFill>
  );
};

/** Checklist row: hand-drawn box, tick and label (same as episode 1's criteria list). */
const CheckRow: React.FC<{
  t: number;
  at: number;
  boxAt: number;
  top: number;
  label: string;
}> = ({ t, at, boxAt, top, label }) => (
  <div
    style={{
      position: "absolute",
      top,
      right: 80,
      display: "flex",
      alignItems: "center",
      gap: 34,
    }}
  >
    <svg viewBox="-50 -50 100 100" style={{ width: 96, height: 96 }}>
      <Draw
        d="M-34 -32L33 -35L36 33L-33 35Z"
        t={t}
        at={boxAt}
        dur={0.4}
        w={6}
        color={INK}
      />
      <Draw
        d="M-26 0L-6 22L34 -38"
        t={t}
        at={at}
        dur={0.3}
        w={10}
        color={INK}
      />
    </svg>
    <div
      style={{
        fontSize: 64,
        fontWeight: 900,
        color: INK,
        opacity: slap(t, at, 0.15) > 0 ? 1 : 0.2,
      }}
    >
      {label}
    </div>
  </div>
);

// 3 · Measured and verified → basis for a certificate (14.3–22.8)
export const VerifyScene: React.FC<P> = ({ t }) => (
  <AbsoluteFill>
    <Note
      t={t}
      at={14.4}
      x={130}
      y={200}
      w={820}
      h={780}
      rot={-1.5}
      seed="e2-check"
      tape
      style={LINED_PAPER}
    >
      <NoteText top={50} size={78}>
        <Mark t={t} at={14.7}>
          صرفه‌جویی
        </Mark>
      </NoteText>
      <CheckRow t={t} at={16.1} boxAt={14.9} top={250} label="سازوکار مشخص" />
      <CheckRow t={t} at={17.5} boxAt={15.05} top={430} label="اندازه‌گیری" />
      <CheckRow t={t} at={18.36} boxAt={15.2} top={610} label="تأیید" />
    </Note>
    <Stamp t={t} at={18.8} y={945} rot={-9} size={64}>
      تأیید شد
    </Stamp>
    <Line t={t} at={19.42} top={1060} size={66} weight={700}>
      مبنای صدور
    </Line>
    <Line t={t} at={20.44} top={1170} size={76}>
      <Mark t={t} at={20.88}>
        گواهی صرفه‌جویی انرژی
      </Mark>
    </Line>
  </AbsoluteFill>
);

// 4 · The certificate: a document tied to a set amount of saved power, tradable on the energy exchange (22.8–31.75)
export const CertScene: React.FC<P> = ({ t }) => (
  <AbsoluteFill>
    <Line t={t} at={22.92} top={190} size={84}>
      یک{" "}
      <Mark t={t} at={24.04}>
        سند
      </Mark>
    </Line>
    <Note
      t={t}
      at={23.4}
      x={110}
      y={360}
      w={860}
      h={560}
      rot={-2}
      seed="e2-cert"
      style={{ padding: 18 }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          border: `5px solid ${INK}`,
          outline: `2px solid ${INK}`,
          outlineOffset: -16,
        }}
      >
        <NoteText top={50} size={62}>
          گواهی صرفه‌جویی انرژی
        </NoteText>
        <div
          style={{
            position: "absolute",
            top: 170,
            left: 60,
            right: 60,
            height: 3,
            background: INK,
            opacity: 0.4,
          }}
        />
        <NoteText top={220} size={44} weight={700}>
          <Mark t={t} at={25.26}>
            مقدار مشخصی
          </Mark>{" "}
          از برق صرفه‌جویی‌شده
        </NoteText>
        <NoteText top={300} size={38} weight={500} color="#6B645A">
          (کیلووات‌ساعت)
        </NoteText>
        <svg
          viewBox="-80 -80 160 160"
          style={{
            position: "absolute",
            left: 50,
            bottom: 30,
            width: 150,
            height: 150,
          }}
        >
          <circle
            r={70}
            fill="none"
            stroke={INK}
            strokeWidth={5}
            strokeDasharray="6 7"
          />
          <g transform="scale(0.8)">
            <Draw d={ICONS.bolt} t={t} at={23.9} dur={0.5} w={8} color={INK} />
          </g>
        </svg>
      </div>
    </Note>
    <Layer>
      <Draw
        d={arrowPath(560, 930, 540, 1030, -40)}
        t={t}
        at={29.0}
        dur={0.4}
        w={7}
        color={INK}
      />
    </Layer>
    <Note
      t={t}
      at={29.4}
      x={190}
      y={1040}
      w={700}
      h={330}
      rot={2}
      seed="e2-board"
      bg={INK}
    >
      <NoteText top={30} size={66} color={C.yellow}>
        بورس انرژی
      </NoteText>
      <svg
        viewBox="0 0 700 330"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
        }}
      >
        {[150, 200, 250].map((y, i) => (
          <Draw
            key={y}
            d={`M80 ${y}H${620 - i * 80}`}
            t={t}
            at={29.7 + i * 0.12}
            dur={0.3}
            w={8}
            color="#FFFDF8"
            opacity={0.5}
          />
        ))}
      </svg>
    </Note>
    <Tape t={t} at={30.44} x={820} y={1290} rot={-6} seed="e2-trade" size={52}>
      معامله
    </Tape>
  </AbsoluteFill>
);

// 5 · Less pressure on the grid, and a tradable asset (31.75–40.95)
export const AssetScene: React.FC<P> = ({ t }) => (
  <AbsoluteFill>
    <Photo
      src="video/pylon.mp4"
      t={t}
      at={31.8}
      x={90}
      y={190}
      w={900}
      h={620}
      rot={-2}
      seed="e2-pylon"
      focusY={0.35}
    />
    <Tape t={t} at={34.52} x={540} y={760} rot={-3} seed="e2-grid" size={56}>
      فشار کمتر روی شبکه
    </Tape>
    <Line t={t} at={32.3} top={900} size={84}>
      صرفه‌جویی
    </Line>
    <Layer>
      <Draw
        d={arrowPath(540, 1030, 540, 1140, 30)}
        t={t}
        at={37.0}
        dur={0.45}
        w={8}
        color={INK}
      />
    </Layer>
    <Line t={t} at={38.14} top={1170} size={80}>
      <Mark t={t} at={38.3}>
        دارایی قابل معامله
      </Mark>
    </Line>
  </AbsoluteFill>
);

// 6 · Timing matters: conditions depend on when and what kind of saving (40.95–48.3)
export const TimeScene: React.FC<P> = ({ t }) => {
  const hours = [0, 6, 12, 18, 24];
  const x = (h: number) => 820 - (h / 24) * 740; // right-to-left timeline
  return (
    <AbsoluteFill>
      <Line t={t} at={41.06} top={200} size={84}>
        <Mark t={t} at={41.2}>
          زمان
        </Mark>{" "}
        هم مهمه
      </Line>
      <Note
        t={t}
        at={41.3}
        x={90}
        y={400}
        w={900}
        h={430}
        rot={-1}
        seed="e2-day"
        tape
        style={GRAPH_PAPER}
      >
        <svg
          viewBox="0 0 900 430"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
          }}
        >
          <rect
            x={x(17)}
            y={120}
            width={x(12) - x(17)}
            height={150}
            fill={C.yellow}
            opacity={0.85 * slap(t, 43.2, 0.3)}
          />
          <Draw
            d={`M${x(0) + 20} 270H${x(24) - 20}`}
            t={t}
            at={41.5}
            dur={0.6}
            w={7}
            color={INK}
          />
          {hours.map((h, i) => (
            <g key={h}>
              <Draw
                d={`M${x(h)} 250V290`}
                t={t}
                at={41.8 + i * 0.08}
                dur={0.2}
                w={6}
                color={INK}
              />
              <text
                x={x(h)}
                y={340}
                textAnchor="middle"
                fontSize={40}
                fontWeight={700}
                fill={INK}
                opacity={slap(t, 41.9 + i * 0.08, 0.2)}
              >
                {fa(h)}
              </text>
            </g>
          ))}
          <Draw d={`M${x(14)} 140V290`}
            t={t}
            at={43.6}
            dur={0.3}
            w={6}
            color={STAMP}
          />
          <text
            x={(x(12) + x(17)) / 2}
            y={100}
            textAnchor="middle"
            fontSize={40}
            fontWeight={900}
            fill={INK}
            opacity={slap(t, 43.4, 0.2)}
          >
            ساعات اوج
          </text>
        </svg>
      </Note>
      <Note
        t={t}
        at={45.66}
        x={570}
        y={930}
        w={390}
        h={290}
        rot={3}
        seed="e2-when"
        tape
      >
        <svg
          viewBox="-80 -80 160 160"
          style={{
            position: "absolute",
            top: 30,
            left: "50%",
            translate: "-50% 0",
            width: 120,
            height: 120,
          }}
        >
          <Draw
            d={circlePath(0, 0, 60) + "M0 0V-40M0 0L30 15"}
            t={t}
            at={45.8}
            dur={0.5}
            w={9}
            color={INK}
          />
        </svg>
        <NoteText top={175} size={52}>
          زمان
        </NoteText>
      </Note>
      <Note
        t={t}
        at={46.42}
        x={120}
        y={950}
        w={390}
        h={290}
        rot={-3}
        seed="e2-kind"
        tape
      >
        <svg
          viewBox="-80 -80 160 160"
          style={{
            position: "absolute",
            top: 30,
            left: "50%",
            translate: "-50% 0",
            width: 120,
            height: 120,
          }}
        >
          <Draw
            d={gearPath(0, 0, 45, 8)}
            t={t}
            at={46.6}
            dur={0.5}
            w={7}
            color={INK}
          />
        </svg>
        <NoteText top={175} size={52}>
          نوع صرفه‌جویی
        </NoteText>
      </Note>
      <Tape
        t={t}
        at={47.42}
        x={540}
        y={1270}
        rot={-2}
        seed="e2-diff"
        size={46}
        bg={INK}
        color="#FFFDF8"
      >
        شرایط متفاوت
      </Tape>
    </AbsoluteFill>
  );
};

// 7 · Enerjino: invests in energy-market instruments, incl. permitted certificates (48.3–58.75)
export const EnerjinoScene: React.FC<P> = ({ t }) => (
  <AbsoluteFill>
    <Line t={t} at={48.4} top={170} size={200}>
      <Mark t={t} at={48.6} dur={0.6}>
        انرژینو
      </Mark>
    </Line>
    <Note
      t={t}
      at={50.78}
      x={570}
      y={560}
      w={410}
      h={360}
      rot={4}
      seed="e2-tools"
      tape
      style={{
        padding: 22,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 14,
      }}
    >
      <Img
        src={staticFile("photos/refinery-night.jpg")}
        style={{
          width: "100%",
          height: 190,
          objectFit: "cover",
          objectPosition: "center 80%",
        }}
      />
      <div
        style={{
          fontSize: 42,
          fontWeight: 900,
          color: INK,
          textAlign: "center",
          lineHeight: 1.3,
        }}
      >
        ابزارهای بازار انرژی
      </div>
    </Note>
    <Note
      t={t}
      at={53.8}
      x={110}
      y={600}
      w={410}
      h={360}
      rot={-3}
      seed="e2-allowed"
      tape
      style={{ padding: 22 }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          border: `4px solid ${INK}`,
          outline: `2px solid ${INK}`,
          outlineOffset: -12,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
        }}
      >
        <svg viewBox="-80 -80 160 160" style={{ width: 120, height: 120 }}>
          <circle
            r={70}
            fill="none"
            stroke={INK}
            strokeWidth={5}
            strokeDasharray="6 7"
          />
          <g transform="scale(0.8)">
            <Draw
              d={ICONS.check}
              t={t}
              at={54.4}
              dur={0.4}
              w={12}
              color={INK}
            />
          </g>
        </svg>
        <div style={{ fontSize: 46, fontWeight: 900, color: INK }}>
          گواهی‌های مجاز
        </div>
      </div>
    </Note>
    <Layer>
      <Draw
        d={arrowPath(200, 1010, 760, 1170, 80)}
        t={t}
        at={54.86}
        dur={0.8}
        w={7}
        color={INK}
      />
    </Layer>
    <Tape t={t} at={56.08} x={560} y={1230} rot={-2} seed="e2-path" size={54}>
      مسیری برای سرمایه‌گذاران
    </Tape>
  </AbsoluteFill>
);

// 8 · "Sometimes energy that isn't used is the start of an opportunity" + logo (58.75–end)
export const TaglineScene: React.FC<P> = ({ t }) => (
  <AbsoluteFill>
    <Photo
      src="photos/bulb.jpg"
      t={t}
      at={58.9}
      x={300}
      y={200}
      w={480}
      h={620}
      rot={-2}
      seed="e2-bulb"
      focus="center 30%"
    />
    <Line t={t} at={58.9} top={900} size={64} weight={700}>
      گاهی انرژی‌ای که مصرف نمی‌شه،
    </Line>
    <Line t={t} at={61.76} top={1020} size={84}>
      خودش{" "}
      <Mark t={t} at={62.4}>
        آغاز یک فرصته
      </Mark>
      .
    </Line>
  </AbsoluteFill>
);
