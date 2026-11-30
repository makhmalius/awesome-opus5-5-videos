import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile } from "remotion";
import { Highlight, Underline } from "@remotion/rough-notation";
import { ICONS } from "../enerjino/art";
import { C, Draw, Layer, circlePath, clamp, ramp } from "../enerjino/ui";
import {
  INK,
  Note,
  Paper,
  Photo,
  Stamp,
  Tape,
  arrowPath,
  loopPath,
  slap,
  step,
} from "./kit";

type P = { t: number };

/** Yellow marker sweep (right-to-left) behind words. */
const Mark: React.FC<{
  t: number;
  at: number;
  dur?: number;
  children: React.ReactNode;
}> = ({ t, at, dur = 0.55, children }) => (
  <Highlight
    color="rgba(255,211,0,0.92)"
    progress={interpolate(t, [at, at + dur], [0, 1], clamp)}
    rtl
    iterations={1}
    padding={{ left: 10, right: 10, top: 0, bottom: 0 }}
  >
    {children}
  </Highlight>
);

/** Headline line that slaps in (stepped). */
const Line: React.FC<{
  t: number;
  at: number;
  top: number;
  size: number;
  weight?: number;
  color?: string;
  children: React.ReactNode;
}> = ({ t, at, top, size, weight = 900, color = INK, children }) => {
  const a = slap(t, at, 0.2);
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 70,
        right: 70,
        textAlign: "center",
        fontSize: size,
        fontWeight: weight,
        color,
        lineHeight: 1.4,
        opacity: a > 0 ? 1 : 0,
        translate: `0 ${(1 - a) * 24}px`,
      }}
    >
      {children}
    </div>
  );
};

/** Scene wrapper: own paper, slides in from the left in steps; stays under the next scene. */
export const VScene: React.FC<{
  t: number;
  start: number;
  end: number;
  children: React.ReactNode;
}> = ({ t, start, end, children }) => {
  if (t < start - 0.01 || t > end + 0.45) return null;
  const a = start === 0 ? 1 : ramp(step(t, 15), start, 0.35);
  const zoom = interpolate(t, [start, end + 0.4], [1, 1.045], clamp);
  return (
    <AbsoluteFill
      style={{
        translate: `${(1 - a) * -1100}px 0`,
        boxShadow: a < 1 ? "30px 0 50px rgba(35,31,32,0.35)" : "none",
      }}
    >
      <Paper />
      <AbsoluteFill
        style={{ scale: String(zoom), transformOrigin: "540px 800px" }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// 1 · Energy in everyday life (0–3.7)
export const IndustryV: React.FC<P> = ({ t }) => (
  <AbsoluteFill>
    <Photo
      src="video/refinery-drone.mp4"
      t={t}
      at={0.35}
      x={100}
      y={230}
      w={640}
      h={480}
      rot={-4}
      seed="p-ref"
    />
    <Photo
      src="photos/tanks.jpg"
      t={t}
      at={0.85}
      x={370}
      y={660}
      w={620}
      h={420}
      rot={3}
      seed="p-tank"
    />
    <Photo
      src="photos/bulb.jpg"
      t={t}
      at={1.35}
      x={110}
      y={950}
      w={330}
      h={430}
      rot={-3}
      seed="p-bulb"
      focus="center 30%"
    />
    <Tape t={t} at={0.45} x={250} y={650} rot={-6} seed="t-oil" size={66}>
      نفت
    </Tape>
    <Tape t={t} at={0.95} x={850} y={1030} rot={4} seed="t-gas" size={66}>
      گاز
    </Tape>
    <Tape t={t} at={1.45} x={300} y={1320} rot={-3} seed="t-el" size={66}>
      برق
    </Tape>
    <Layer>
      <Draw
        d="M470 1150l40-30M480 1200l55-5M470 1250l42 28"
        t={t}
        at={1.7}
        dur={0.35}
        w={7}
        color={INK}
      />
    </Layer>
  </AbsoluteFill>
);

// 2 · Opening question (3.7–8.0)
export const PowerV: React.FC<P> = ({ t }) => (
  <AbsoluteFill>
    <Photo
      src="video/pylon.mp4"
      t={t}
      at={3.75}
      x={80}
      y={190}
      w={920}
      h={690}
      rot={-2}
      seed="p-pyl"
    />
    <Line t={t} at={4.0} top={960} size={112}>
      سرمایه‌گذاری
    </Line>
    <Line t={t} at={5.3} top={1120} size={96}>
      در{" "}
      <Mark t={t} at={5.46}>
        بازار انرژی
      </Mark>
      ؟
    </Line>
    <Layer>
      <Draw
        d={arrowPath(860, 1180, 900, 900, -60)}
        t={t}
        at={6.3}
        dur={0.45}
        w={7}
        color={INK}
      />
    </Layer>
  </AbsoluteFill>
);

// 3 · Fund introduction (8.0–17.7)
export const FundV: React.FC<P> = ({ t }) => (
  <AbsoluteFill>
    <Line t={t} at={8.1} top={190} size={220}>
      <Mark t={t} at={8.3} dur={0.6}>
        انرژینو
      </Mark>
    </Line>
    <Line t={t} at={9.2} top={520} size={62} weight={700}>
      <Underline
        color={INK}
        strokeWidth={5}
        progress={interpolate(t, [9.6, 10.3], [0, 1], clamp)}
        rtl
        iterations={2}
      >
        صندوق انرژی نوویرا
      </Underline>
    </Line>
    <Note
      t={t}
      at={11.2}
      x={250}
      y={700}
      w={580}
      h={190}
      rot={-3}
      seed="n-coupon"
      style={{
        border: `5px solid ${INK}`,
        borderRadius: 20,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 30,
      }}
    >
      <div
        style={{
          width: 0,
          height: 130,
          borderRight: `4px dashed ${INK}`,
          order: 2,
        }}
      />
      <div style={{ fontSize: 64, fontWeight: 900, color: INK, order: 1 }}>
        واحد صندوق
      </div>
      <Img
        src={staticFile("logo/logo-icon.png")}
        style={{ width: 110, height: 110, order: 3 }}
      />
    </Note>
    <Layer>
      <Draw
        d={arrowPath(560, 920, 540, 1040, 40)}
        t={t}
        at={14.2}
        dur={0.5}
        w={7}
        color={INK}
      />
    </Layer>
    <Photo
      src="photos/refinery-night.jpg"
      focus="center 82%"
      t={t}
      at={15.6}
      x={150}
      y={1050}
      w={380}
      h={260}
      rot={-5}
      seed="p-ref2"
    />
    <Photo
      src="photos/pylons.jpg"
      t={t}
      at={15.75}
      x={530}
      y={1070}
      w={400}
      h={260}
      rot={4}
      seed="p-pyl2"
    />
    <Tape t={t} at={15.95} x={540} y={1290} rot={-2} seed="t-market" size={56}>
      بازار انرژی
    </Tape>
  </AbsoluteFill>
);

/** Certificate card with a photo thumbnail and an icon seal. */
const Cert: React.FC<{
  t: number;
  at: number;
  y: number;
  rot: number;
  seed: string;
  photo: string;
  icons: string[];
  markAt: number;
  children: React.ReactNode;
}> = ({ t, at, y, rot, seed, photo, icons, markAt, children }) => (
  <Note
    t={t}
    at={at}
    x={100}
    y={y}
    w={880}
    h={320}
    rot={rot}
    seed={seed}
    style={{ padding: 16 }}
  >
    <div
      style={{
        width: "100%",
        height: "100%",
        border: `4px solid ${INK}`,
        outline: `2px solid ${INK}`,
        outlineOffset: -14,
        display: "flex",
        alignItems: "center",
        gap: 30,
        padding: "0 34px",
      }}
    >
      <Img
        src={staticFile(photo)}
        style={{
          width: 220,
          height: 220,
          objectFit: "cover",
          objectPosition: photo.includes("refinery")
            ? "center 85%"
            : "center 30%",
          border: `4px solid ${INK}`,
        }}
      />
      <div
        style={{
          flex: 1,
          fontSize: 56,
          fontWeight: 900,
          color: INK,
          lineHeight: 1.45,
        }}
      >
        <Mark t={t} at={markAt}>
          {children}
        </Mark>
      </div>
      <svg viewBox="-80 -80 160 160" style={{ width: 120, height: 120 }}>
        <circle
          r={70}
          fill="none"
          stroke={INK}
          strokeWidth={5}
          strokeDasharray="6 7"
        />
        {icons.map((d, i) => (
          <g
            key={i}
            transform={`translate(${(i - (icons.length - 1) / 2) * 50} 0) scale(${icons.length > 1 ? 0.6 : 0.8})`}
          >
            <Draw
              d={d}
              t={t}
              at={at + 0.2 + i * 0.2}
              dur={0.5}
              w={8}
              color={INK}
            />
          </g>
        ))}
      </svg>
    </div>
  </Note>
);

// 4 · Market instruments (17.7–26.1)
export const CertV: React.FC<P> = ({ t }) => (
  <AbsoluteFill>
    <Line t={t} at={17.86} top={220} size={92}>
      گواهی‌های{" "}
      <Mark t={t} at={18.1}>
        انرژی
      </Mark>
    </Line>
    <Cert
      t={t}
      at={20.1}
      y={460}
      rot={-2}
      seed="c-oil"
      photo="photos/refinery-night.jpg"
      icons={[ICONS.drop]}
      markAt={20.3}
    >
      گواهی مرتبط با نفت
    </Cert>
    <Cert
      t={t}
      at={22.2}
      y={840}
      rot={2}
      seed="c-save"
      photo="photos/bulb.jpg"
      icons={[ICONS.bolt, ICONS.flame]}
      markAt={22.4}
    >
      گواهی صرفه‌جویی
      <br />
      برق و گاز
    </Cert>
    <Stamp t={t} at={24.66} y={1220} size={48}>
      انتخاب با تیم مدیریت صندوق
    </Stamp>
  </AbsoluteFill>
);

// 5 · Nahal experience (26.1–31.45)
export const NahalV: React.FC<P> = ({ t }) => (
  <AbsoluteFill>
    <Photo
      src="video/saffron.mp4"
      tint={false}
      t={t}
      at={26.15}
      x={60}
      y={190}
      w={960}
      h={720}
      rot={2}
      seed="p-saf"
    />
    <Tape t={t} at={26.6} x={800} y={840} rot={6} seed="t-saf" size={52}>
      زعفران
    </Tape>
    <Line t={t} at={27.0} top={990} size={100}>
      تجربهٔ نوویرا
    </Line>
    <Line t={t} at={28.2} top={1140} size={76}>
      در{" "}
      <Mark t={t} at={28.34}>
        صندوق نهال
      </Mark>
    </Line>
  </AbsoluteFill>
);

// 6 · Portfolio decisions (31.45–43.0)
export const DataV: React.FC<P> = ({ t }) => {
  const pts = [
    { x: 230, y: 470, at: 32.28, label: "عرضه", tx: 330, ty: 980, rot: -4 },
    {
      x: 470,
      y: 360,
      at: 34.3,
      label: "حجم معاملات",
      tx: 640,
      ty: 1100,
      rot: 3,
    },
    {
      x: 700,
      y: 230,
      at: 36.5,
      label: "وزن در سبد",
      tx: 400,
      ty: 1220,
      rot: -2,
    },
  ];
  const active = (p: (typeof pts)[number], i: number) =>
    t > p.at && (i === pts.length - 1 ? t < 39.7 : t < pts[i + 1].at);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: t >= 39.75 ? 0 : 1 }}>
        <Note
          t={t}
          at={31.5}
          x={90}
          y={200}
          w={900}
          h={700}
          rot={-1.5}
          seed="n-graph"
          tape
          style={{
            backgroundColor: "#FBF8EF",
            backgroundImage:
              "linear-gradient(rgba(60,110,160,0.18) 2px, transparent 2px), linear-gradient(90deg, rgba(60,110,160,0.18) 2px, transparent 2px)",
            backgroundSize: "60px 60px",
          }}
        >
          <svg viewBox="0 0 900 700" style={{ width: "100%", height: "100%" }}>
            <Draw
              d="M90 80V620H840"
              t={t}
              at={31.6}
              dur={0.6}
              w={6}
              color={INK}
            />
            <Draw
              d="M110 560L230 470L340 500L470 360L580 400L700 230L820 150"
              t={t}
              at={31.9}
              dur={7}
              w={9}
              color={INK}
            />
            {pts.map((p, i) => (
              <g key={p.label}>
                <path
                  d={circlePath(p.x, p.y, 13)}
                  fill={active(p, i) ? C.yellow : INK}
                  opacity={t > p.at ? 1 : 0}
                />
                <Draw
                  d={loopPath(p.x, p.y, 48, 40)}
                  t={t}
                  at={p.at + 0.1}
                  dur={0.4}
                  w={5}
                  color={INK}
                />
              </g>
            ))}
          </svg>
        </Note>
        {pts.map((p, i) => (
          <Tape
            key={p.label}
            t={t}
            at={p.at}
            x={p.tx}
            y={p.ty}
            rot={p.rot}
            seed={`t-d${i}`}
            size={58}
            bg={active(p, i) ? C.yellow : "#FFFDF8"}
          >
            {p.label}
          </Tape>
        ))}
      </AbsoluteFill>
      <Photo
        src="photos/refinery-night.jpg"
        focus="center 82%"
        t={t}
        at={39.75}
        x={80}
        y={220}
        w={920}
        h={660}
        rot={2}
        seed="p-ref3"
      />
      <Line t={t} at={41.4} top={960} size={170}>
        <Mark t={t} at={41.6}>
          انرژینو
        </Mark>
      </Line>
    </AbsoluteFill>
  );
};

// 7 · Outlook (43.0–49.5)
export const FutureV: React.FC<P> = ({ t }) => (
  <AbsoluteFill>
    <Line t={t} at={43.84} top={200} size={92}>
      ابزارهای تازه
    </Line>
    <Line t={t} at={46.0} top={330} size={80}>
      <Mark t={t} at={46.1}>
        گزینه‌های بیشتر
      </Mark>
    </Line>
    <Note
      t={t}
      at={43.14}
      x={570}
      y={560}
      w={400}
      h={320}
      rot={4}
      seed="n-oil"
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
          height: 180,
          objectFit: "cover",
          objectPosition: "center 80%",
        }}
      />
      <div style={{ fontSize: 46, fontWeight: 900, color: INK }}>گواهی نفت</div>
    </Note>
    <Note
      t={t}
      at={43.4}
      x={110}
      y={600}
      w={400}
      h={320}
      rot={-3}
      seed="n-save"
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
        src={staticFile("photos/bulb.jpg")}
        style={{ width: "100%", height: 180, objectFit: "cover" }}
      />
      <div style={{ fontSize: 40, fontWeight: 900, color: INK }}>
        صرفه‌جویی برق و گاز
      </div>
    </Note>
    <Note
      t={t}
      at={44.44}
      x={320}
      y={980}
      w={440}
      h={250}
      rot={-2}
      seed="n-new"
      dashed
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 20,
      }}
    >
      <svg viewBox="-40 -40 80 80" style={{ width: 70, height: 70 }}>
        <Draw d={ICONS.plus} t={t} at={44.6} dur={0.4} w={8} color={INK} />
      </svg>
      <div style={{ fontSize: 54, fontWeight: 900, color: INK }}>
        گواهی تازه
      </div>
    </Note>
    <Tape
      t={t}
      at={45.2}
      x={700}
      y={1190}
      rot={6}
      seed="t-ifl"
      size={40}
      bg={INK}
      color="#FFFDF8"
    >
      در صورت عرضه
    </Tape>
  </AbsoluteFill>
);

// 8 · Criteria + logo end card (49.5–60)
export const EndV: React.FC<P & { logoAt: number }> = ({ t, logoAt }) => {
  const rows = [
    { at: 52.58, label: "قیمت" },
    { at: 53.36, label: "حجم معاملات" },
    { at: 54.58, label: "نقش در سبد" },
  ];
  const sheet = ramp(step(t, 15), logoAt, 0.4);
  const W = 620;
  const s = W / 1389;
  const left = (1080 - W) / 2;
  const top = 470;
  const eIn = ramp(t, logoAt + 0.8, 0.9);
  const textIn = ramp(t, logoAt + 1.4, 0.7);
  return (
    <AbsoluteFill>
      <Note
        t={t}
        at={49.55}
        x={110}
        y={180}
        w={860}
        h={1000}
        rot={-1}
        seed="n-list"
        tape
        style={{
          backgroundColor: "#FBF8EF",
          backgroundImage:
            "linear-gradient(rgba(60,110,160,0.22) 2px, transparent 2px)",
          backgroundSize: "100% 90px",
          backgroundPosition: "0 60px",
          borderRight: "4px solid rgba(181,64,46,0.5)",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 50,
            left: 0,
            right: 0,
            textAlign: "center",
            fontSize: 84,
            fontWeight: 900,
            color: INK,
          }}
        >
          معیار{" "}
          <Mark t={t} at={49.8}>
            بررسی
          </Mark>
        </div>
        {rows.map((r, i) => (
          <div
            key={r.label}
            style={{
              position: "absolute",
              top: 290 + i * 200,
              right: 80,
              display: "flex",
              alignItems: "center",
              gap: 34,
            }}
          >
            <svg viewBox="-50 -50 100 100" style={{ width: 100, height: 100 }}>
              <Draw
                d="M-34 -32L33 -35L36 33L-33 35Z"
                t={t}
                at={50.2 + i * 0.15}
                dur={0.4}
                w={6}
                color={INK}
              />
              <Draw
                d="M-26 0L-6 22L34 -38"
                t={t}
                at={r.at}
                dur={0.3}
                w={10}
                color={INK}
              />
            </svg>
            <div
              style={{
                fontSize: 70,
                fontWeight: 900,
                color: INK,
                opacity: slap(t, r.at, 0.15) > 0 ? 1 : 0.18,
              }}
            >
              {r.label}
            </div>
          </div>
        ))}
      </Note>
      {sheet > 0 && (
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
              at={logoAt + 0.45}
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
      )}
    </AbsoluteFill>
  );
};
