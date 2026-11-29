import React from "react";
import {AbsoluteFill, Img, interpolate, staticFile} from "remotion";
import {ICONS, Icon, Refinery, Saffron, pylonPath} from "./art";
import {At, C, Draw, Layer, Pill, Rise, circlePath, clamp, ramp} from "./ui";

type P = {t: number};

/** Bordered card with an optional self-drawing icon on its right (RTL start). */
const Card: React.FC<{
  t: number;
  at: number;
  top: number;
  height?: number;
  icons?: string[];
  active?: boolean;
  dashed?: boolean;
  size?: number;
  children: React.ReactNode;
}> = ({t, at, top, height = 190, icons = [], active = false, dashed = false, size = 54, children}) => {
  const a = ramp(t, at, 0.5);
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 120,
        right: 120,
        height,
        display: "flex",
        alignItems: "center",
        gap: 28,
        padding: "0 44px",
        border: `4px ${dashed ? "dashed" : "solid"} ${C.yellow}`,
        borderRadius: 30,
        background: active ? "rgba(255,211,0,0.16)" : "rgba(35,31,32,0.92)",
        boxShadow: active ? "0 0 70px rgba(255,211,0,0.35)" : "none",
        color: C.white,
        fontSize: size,
        fontWeight: 700,
        lineHeight: 1.4,
        opacity: a,
        translate: `0 ${(1 - a) * 60}px`,
      }}
    >
      {icons.length > 0 && (
        <svg viewBox={`${-70 - (icons.length - 1) * 55} -70 ${140 + (icons.length - 1) * 110} 140`} style={{height: 110, flexShrink: 0}}>
          {icons.map((d, i) => (
            <Icon key={i} d={d} x={-i * 110} y={0} t={t} at={at + 0.2 + i * 0.25} />
          ))}
        </svg>
      )}
      <div>{children}</div>
    </div>
  );
};

// 1 · Energy in everyday life (0–3.7)
export const IndustryScene: React.FC<P> = ({t}) => {
  const items = [
    {x: 820, at: 0.4, icon: ICONS.drop, label: "نفت"},
    {x: 540, at: 0.9, icon: ICONS.flame, label: "گاز"},
    {x: 260, at: 1.4, icon: ICONS.bolt, label: "برق"},
  ];
  return (
    <AbsoluteFill>
      <Layer>
        <Refinery t={t} at={0} base={880} span={2.2} />
        {items.map((it) => (
          <Icon key={it.label} d={it.icon} x={it.x} y={1060} t={t} at={it.at} scale={1.15} dur={0.6} />
        ))}
      </Layer>
      {items.map((it) => (
        <At key={it.label} x={it.x} y={1160}>
          <Pill t={t} at={it.at} size={60}>
            {it.label}
          </Pill>
        </At>
      ))}
    </AbsoluteFill>
  );
};

// 2 · Opening question (3.7–8.0)
export const PowerScene: React.FC<P> = ({t}) => {
  const s = 3.7;
  const wires = [
    "M145 408Q520 520 705 482",
    "M375 408Q560 500 935 482",
    "M175 488Q520 590 735 552",
    "M345 488Q560 580 905 552",
  ];
  return (
    <AbsoluteFill>
      <Layer>
        <Draw d={pylonPath(260, 900, 580)} t={t} at={s} dur={1.4} w={5} />
        <Draw d={pylonPath(820, 900, 500)} t={t} at={s + 0.3} dur={1.4} w={5} />
        {wires.map((d, i) => (
          <Draw key={i} d={d} t={t} at={s + 1.1 + i * 0.12} dur={1} w={3} opacity={0.8} />
        ))}
        <Draw d="M80 900H1000" t={t} at={s} dur={0.8} w={5} />
      </Layer>
      <Rise t={t} at={4.0} top={1000} size={104} weight={900}>
        سرمایه‌گذاری
      </Rise>
      <Rise t={t} at={5.4} top={1150} size={92} weight={900}>
        در بازار <span style={{color: C.yellow}}>انرژی</span>؟
      </Rise>
    </AbsoluteFill>
  );
};

// 3 · Fund introduction (8.0–17.7)
export const FundScene: React.FC<P> = ({t}) => {
  const nameIn = ramp(t, 8.1, 0.7);
  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 0,
          right: 0,
          textAlign: "center",
          fontSize: 210,
          fontWeight: 900,
          color: C.yellow,
          lineHeight: 1.3,
          opacity: nameIn,
          scale: String(interpolate(nameIn, [0, 1], [0.85, 1])),
        }}
      >
        انرژینو
      </div>
      <Rise t={t} at={9.2} top={540} size={58} weight={500} color={C.muted}>
        صندوق انرژی نوویرا
      </Rise>
      <Card t={t} at={11.2} top={760} height={170} icons={["M-50 -30h100v60h-100z M-30 -30v60 M30 -30v60"]}>
        واحد صندوق
      </Card>
      <Layer>
        <Draw d="M540 950V1050M505 1018L540 1053L575 1018" t={t} at={14.2} dur={0.6} w={7} />
      </Layer>
      <Card t={t} at={15.6} top={1080} height={170} icons={["M-55 35L-25 5L5 20L55 -35M30 -35H55V-10"]} active={t > 15.6}>
        بازار انرژی
      </Card>
    </AbsoluteFill>
  );
};

// 4 · Market instruments (17.7–26.1)
export const CertScene: React.FC<P> = ({t}) => (
  <AbsoluteFill>
    <Rise t={t} at={17.86} top={290} size={84} weight={900}>
      گواهی‌های <span style={{color: C.yellow}}>انرژی</span>
    </Rise>
    <Card t={t} at={20.1} top={520} height={220} icons={[ICONS.drop]} active={t > 20.26 && t < 22.3}>
      گواهی مرتبط با نفت
    </Card>
    <Card t={t} at={22.2} top={790} height={220} icons={[ICONS.bolt, ICONS.flame]} active={t > 22.36 && t < 24.6}>
      گواهی صرفه‌جویی
      <br />
      برق و گاز
    </Card>
    <At y={1100}>
      <Pill t={t} at={24.66} size={46} active>
        انتخاب با تیم مدیریت صندوق
      </Pill>
    </At>
  </AbsoluteFill>
);

// 5 · Nahal experience (26.1–31.45) — saffron line art, no report
export const NahalScene: React.FC<P> = ({t}) => {
  const zoom = interpolate(t, [26.1, 31.5], [1, 1.08], clamp);
  return (
    <AbsoluteFill>
      <Layer style={{scale: String(zoom), transformOrigin: "540px 700px"}}>
        <Saffron t={t} at={26.2} cx={540} cy={620} />
      </Layer>
      <Rise t={t} at={27.0} top={1120} size={84} weight={900}>
        تجربهٔ نوویرا
      </Rise>
      <Rise t={t} at={28.3} top={1240} size={64} weight={700} color={C.yellow}>
        در صندوق نهال
      </Rise>
    </AbsoluteFill>
  );
};

// 6 · Portfolio decisions (31.45–43.0)
export const DataScene: React.FC<P> = ({t}) => {
  const chartOut = 1 - ramp(t, 39.6, 0.4);
  const pts = [
    {x: 300, y: 690, at: 32.28, label: "عرضه", until: 34.3},
    {x: 560, y: 560, at: 34.3, label: "حجم معاملات", until: 36.5},
    {x: 820, y: 420, at: 36.5, label: "وزن در سبد", until: 39.7},
  ];
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: chartOut}}>
        <Layer>
          <Draw d="M140 260V860H960" t={t} at={31.5} dur={0.8} w={5} opacity={0.7} />
          {[410, 560, 710].map((y, i) => (
            <Draw key={y} d={`M150 ${y}H950`} t={t} at={31.7 + i * 0.1} dur={0.8} w={2} opacity={0.25} />
          ))}
          <Draw d="M160 780L300 690L420 720L560 560L680 610L820 420L940 330" t={t} at={31.8} dur={7.2} w={7} />
          {pts.map((p) => (
            <g key={p.label} opacity={ramp(t, p.at, 0.3)}>
              <path d={circlePath(p.x, p.y, 16)} fill={t > p.at && t < p.until ? C.yellow : C.charcoal} stroke={C.yellow} strokeWidth={5} />
            </g>
          ))}
        </Layer>
        {pts.map((p, i) => (
          <At key={p.label} y={960 + i * 130}>
            <Pill t={t} at={p.at} size={56} active={t > p.at && t < p.until}>
              {p.label}
            </Pill>
          </At>
        ))}
      </AbsoluteFill>
      {t > 39.6 && (
        <AbsoluteFill style={{opacity: ramp(t, 39.7, 0.4)}}>
          <Layer>
            <Refinery t={t} at={39.75} base={880} span={1.4} />
          </Layer>
          <Rise t={t} at={41.4} top={980} size={150} weight={900} color={C.yellow}>
            انرژینو
          </Rise>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

// 7 · Outlook (43.0–49.5)
export const FutureScene: React.FC<P> = ({t}) => (
  <AbsoluteFill>
    <Rise t={t} at={43.84} top={260} size={80} weight={900}>
      ابزارهای تازه
    </Rise>
    <Rise t={t} at={46.08} top={370} size={72} weight={900} color={C.yellow}>
      گزینه‌های بیشتر
    </Rise>
    <Card t={t} at={43.14} top={560} height={170} icons={[ICONS.drop]} size={50}>
      گواهی نفت
    </Card>
    <Card t={t} at={43.4} top={760} height={170} icons={[ICONS.bolt]} size={50}>
      صرفه‌جویی برق و گاز
    </Card>
    <Card t={t} at={44.44} top={960} height={170} icons={[ICONS.plus]} dashed active={t > 44.6} size={50}>
      گواهی تازه
    </Card>
    <At y={1160}>
      <Pill t={t} at={45.2} size={40}>
        در صورت عرضه
      </Pill>
    </At>
  </AbsoluteFill>
);

// 8 · Criteria + logo end card (49.5–60)
export const EndScene: React.FC<P & {logoAt: number}> = ({t, logoAt}) => {
  const rows = [
    {at: 52.58, label: "قیمت"},
    {at: 53.36, label: "حجم معاملات"},
    {at: 54.58, label: "نقش در سبد"},
  ];
  // White circular wipe into the logo card.
  const wipe = interpolate(t, [logoAt, logoAt + 0.7], [0, 1500], {...clamp});
  // Logo geometry: vertical logo (1389×1965) shown 620px wide.
  const W = 620;
  const s = W / 1389;
  const left = (1080 - W) / 2;
  const top = 470;
  const ringAt = logoAt + 0.35;
  const eIn = ramp(t, logoAt + 0.8, 0.9);
  const textIn = ramp(t, logoAt + 1.4, 0.7);
  return (
    <AbsoluteFill>
      <Rise t={t} at={49.6} top={300} size={84} weight={900}>
        معیار <span style={{color: C.yellow}}>بررسی</span>
      </Rise>
      {rows.map((r, i) => (
        <Card key={r.label} t={t} at={r.at} top={520 + i * 210} height={170} icons={[ICONS.check]} active={t > r.at} size={58}>
          {r.label}
        </Card>
      ))}
      {wipe > 0 && (
        <AbsoluteFill style={{background: C.white, clipPath: `circle(${wipe}px at 540px 790px)`}}>
          <Layer>
            <Draw d={circlePath(left + 694 * s, top + 694 * s, 683 * s)} t={t} at={ringAt} dur={0.9} w={22 * s} />
          </Layer>
          {/* The E: the logo image clipped inside the ring, wiped in from the left */}
          <div style={{position: "absolute", left, top, width: W, clipPath: `inset(0 ${(1 - eIn) * 100}% 0 0)`}}>
            <Img
              src={staticFile("logo/logo-vertical.png")}
              style={{width: W, display: "block", clipPath: `circle(${296}px at ${694 * s}px ${694 * s}px)`}}
            />
          </div>
          {/* Wordmark under the ring */}
          <div style={{position: "absolute", left, top, width: W, opacity: textIn, translate: `0 ${(1 - textIn) * 30}px`}}>
            <Img src={staticFile("logo/logo-vertical.png")} style={{width: W, display: "block", clipPath: `inset(${1530 * s}px 0 0 0)`}} />
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
