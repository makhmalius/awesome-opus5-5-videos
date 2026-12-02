// Episode 3 scenes: each is a miniature "painting" inside the panel; the camera drifts between its parts
// and the elements come alive in step with the narration.
import React from "react";
import { AbsoluteFill } from "remotion";
import { NASTALIQ } from "./herat";
import {
  Alive,
  Archer,
  BlossomTree,
  Bird,
  Cartouche,
  Chimney,
  CloudScroll,
  Cypress,
  Figure,
  Furnace,
  Gear,
  GridTower,
  H,
  Hills,
  Inked,
  Meadow,
  PANEL,
  Pavilion,
  Shamseh,
  Smoke,
  Stream,
  TiledWall,
  Wire,
  World,
  alive,
  archPath,
  circ,
  kf,
} from "./herat";

type P = { t: number };

/** Keep world point (px, py) at panel point (qx, qy) for zoom s. */
const focus = (
  px: number,
  py: number,
  s: number,
  qx = PANEL.w / 2,
  qy = PANEL.h / 2,
) => ({ tx: qx - px * s, ty: qy - py * s });

const Sky: React.FC<{ w: number; t: number; y?: number }> = ({
  w,
  t,
  y = 0,
}) => (
  <g>
    <rect x={0} y={y} width={w} height={460} fill={H.sky} />
    {Array.from({ length: Math.ceil(w / 420) }, (_, i) => (
      <CloudScroll
        key={i}
        x={160 + i * 420 + Math.sin(t * 0.3 + i) * 14}
        y={y + 120 + (i % 2) * 90}
        s={0.9}
      />
    ))}
  </g>
);

// 1 · The chimney, and a better machine kilometres away (0–7.7)
export const HookScene: React.FC<P> = ({ t }) => {
  const W = 2000;
  const s = kf(t, [6.2, 7.4], [1, 0.48]);
  const tx = kf(t, [3.6, 5.6], [-1040, 0]);
  const ty = kf(t, [6.2, 7.4], [0, (PANEL.h - PANEL.h * 0.48) / 2]);
  const smoke = kf(t, [6.3, 7.5], [1, 0.25]);
  const gear = t * 40 + Math.max(0, t - 6.2) * 120;
  return (
    <AbsoluteFill>
      <World tx={tx} ty={ty} s={s}>
        <Sky w={W} t={t} />
        <Hills y={430} w={W} />
        <Meadow x={0} y={470} w={W} h={760} seed={5} />
        <Stream
          d="M0 1150C400 1080 700 1180 1000 1100S1600 1000 2000 1080"
          t={t}
        />
        {/* Far side: the workshop with the better device */}
        <Cypress x={120} y={900} h={300} />
        <BlossomTree x={250} y={930} s={1.2} seed={2} />
        <Pavilion x={330} y={900} w={330} h={340}>
          <Gear x={495} y={760} r={52} angle={gear} />
        </Pavilion>
        <Figure
          x={700}
          y={905}
          s={1.4}
          robe={H.turq}
          arm={30 + Math.sin(t * 4) * 15}
        />
        <Cypress x={830} y={900} h={260} />
        {/* The winding road between them */}
        <Inked
          d="M560 960C760 1010 900 900 1100 960S1450 1040 1640 960"
          t={t}
          at={4.0}
          dur={1.6}
          stroke={H.gold}
          w={6}
        />
        {/* Near side: the city and the chimney */}
        <TiledWall x={1080} y={920} w={880} h={210} />
        <Pavilion x={1160} y={920} w={260} h={300} />
        <Chimney x={1660} y={920} h={430} />
        <Smoke x={1660} y={476} amount={smoke} t={t} />
        <Cypress x={1500} y={930} h={240} />
        <Cypress x={1900} y={930} h={280} />
      </World>
      <Cartouche t={t} at={4.1} x={480} y={110} out={6.1} size={46}>
        کیلومترها دورتر
      </Cartouche>
    </AbsoluteFill>
  );
};

// 2 · "How?" then the workshop optimising its equipment (7.7–16.7)
export const WorkshopScene: React.FC<P> = ({ t }) => {
  const s = kf(t, [9.3, 12, 13.6, 15], [1, 1.32, 1.32, 1]);
  const { tx, ty } = focus(
    480,
    kf(t, [9.3, 12, 13.6, 15], [610, 760, 760, 610]),
    s,
  );
  const ang = t * 25 + Math.max(0, t - 12.2) * 70;
  const glow = alive(t, 12.2, 1);
  const dim = 1 - alive(t, 9.2, 0.5);
  return (
    <AbsoluteFill>
      <World tx={tx} ty={ty} s={s}>
        <Sky w={960} t={t} />
        <Meadow x={0} y={980} w={960} h={260} seed={7} />
        <Cypress x={70} y={1000} h={340} />
        <Cypress x={890} y={1000} h={340} />
        <Pavilion x={130} y={1000} w={700} h={680} dome>
          <rect x={290} y={460} width={380} height={540} fill="#24346E" />
          <circle
            cx={480}
            cy={760}
            r={110}
            fill={H.goldL}
            opacity={0.35 * glow}
          />
          <Gear x={480} y={760} r={70} angle={ang} />
          <Gear x={575} y={672} r={36} angle={-ang * 1.8} color={H.turqL} />
          <path
            d="M330 600H420M540 860H650V700"
            fill="none"
            stroke={H.gold}
            strokeWidth={6}
          />
          <Figure
            x={395}
            y={990}
            s={1.5}
            robe={H.verm}
            arm={40 + Math.sin(t * 5) * 20}
          />
          <Figure
            x={590}
            y={990}
            s={1.5}
            robe={H.turq}
            arm={10 + Math.sin(t * 4 + 1) * 15}
            flip
          />
        </Pavilion>
      </World>
      {dim > 0 && (
        <AbsoluteFill style={{ background: H.ivory, opacity: 0.55 * dim }} />
      )}
      <Cartouche t={t} at={7.88} x={480} y={560} out={9.25} size={82} nastaliq>
        می‌گی چطور؟!
      </Cartouche>
      <Cartouche t={t} at={11.92} x={480} y={100} out={16.4} size={46}>
        بهینه‌سازی تجهیزات
      </Cartouche>
      <Cartouche t={t} at={14.66} x={290} y={1120} size={42}>
        برق کمتر
      </Cartouche>
      <Cartouche t={t} at={15.1} x={670} y={1120} size={42}>
        گاز کمتر
      </Cartouche>
    </AbsoluteFill>
  );
};

// 3 · Less strain on the grid; less generation in fuel-fired plants (16.7–23.0)
export const GridScene: React.FC<P> = ({ t }) => {
  const ty = kf(t, [19.6, 21.0], [0, -980]);
  const strain = 1 - alive(t, 17.8, 1.0);
  const smoke = kf(t, [21.3, 22.6], [1, 0.25]);
  const towers = [
    { x: 400, y: 640, h: 300 },
    { x: 650, y: 820, h: 300 },
    { x: 820, y: 1120, h: 300 },
    { x: 760, y: 1450, h: 300 },
  ];
  return (
    <AbsoluteFill>
      <World tx={0} ty={ty}>
        <Sky w={960} t={t} />
        <Hills y={420} w={960} color={H.ochre} />
        <Meadow x={0} y={460} w={960} h={1760} seed={9} />
        <Stream
          d="M0 900C200 860 300 1000 420 1100S300 1500 0 1600"
          t={t}
          w={38}
        />
        <Pavilion x={60} y={560} w={230} h={250}>
          <Gear x={175} y={470} r={30} angle={t * 60} />
        </Pavilion>
        <Cypress x={330} y={580} h={200} />
        {towers.map((tw) => (
          <GridTower key={tw.x + tw.y} x={tw.x} y={tw.y} h={tw.h} />
        ))}
        <Wire x1={290} y1={330} x2={400} y2={360} t={t} strain={strain} />
        {towers.slice(0, -1).map((a, i) => {
          const b = towers[i + 1];
          return (
            <Wire
              key={i}
              x1={a.x}
              y1={a.y - a.h + 30}
              x2={b.x}
              y2={b.y - b.h + 30}
              t={t + i}
              strain={strain}
            />
          );
        })}
        {/* Fuel-fired power plant at the bottom */}
        <TiledWall x={120} y={2050} w={720} h={170} />
        <Pavilion x={260} y={2050} w={440} h={330} dome={false} />
        <Chimney x={320} y={1720} h={240} />
        <Chimney x={640} y={1720} h={240} />
        <Smoke x={320} y={1466} amount={smoke} t={t} />
        <Smoke x={640} y={1466} amount={smoke} t={t + 0.5} />
        <Wire x1={760} y1={1180} x2={640} y2={1700} t={t} strain={strain} />
        <BlossomTree x={110} y={1900} s={1} seed={4} />
        <Cypress x={880} y={2000} h={260} />
      </World>
      <Cartouche t={t} at={18.26} x={480} y={100} out={19.6} size={46}>
        فشار کمتر روی شبکه
      </Cartouche>
      <Cartouche t={t} at={21.0} x={480} y={100} size={44}>
        تولید کمتر در نیروگاه سوختی
      </Cartouche>
    </AbsoluteFill>
  );
};

// 4 · Less gas burnt for heating and production (23.0–27.5)
export const GasScene: React.FC<P> = ({ t }) => {
  const amount = kf(t, [24.7, 26.3], [1, 0.35]);
  return (
    <AbsoluteFill>
      <World tx={0} ty={0}>
        <rect x={0} y={0} width={960} height={1220} fill={H.ochre} />
        <rect x={0} y={0} width={960} height={60} fill={H.lapis} />
        <path d="M0 60H960" stroke={H.gold} strokeWidth={4} />
        <rect x={0} y={1000} width={960} height={220} fill="#9C6B3B" />
        <Furnace x={480} y={1000} w={300} h={380} amount={amount} t={t} />
        <path
          d="M330 640H170V940M630 640H790V940"
          fill="none"
          stroke={H.gold}
          strokeWidth={10}
          strokeLinecap="round"
        />
        {/* Heating (left room) and production (right, a gear) */}
        <path
          d={archPath(170, 1000, 190, 240)}
          fill={H.lapisD}
          stroke={H.gold}
          strokeWidth={4}
        />
        <path
          d="M120 960V880M150 960V870M180 960V880M210 960V870"
          stroke={H.verm}
          strokeWidth={8}
          strokeLinecap="round"
          opacity={0.4 + 0.6 * amount}
        />
        <path
          d={archPath(790, 1000, 190, 240)}
          fill={H.lapisD}
          stroke={H.gold}
          strokeWidth={4}
        />
        <Gear x={790} y={905} r={42} angle={t * 50} />
        <Smoke x={480} y={420} amount={amount} t={t} />
      </World>
      <Cartouche t={t} at={24.74} x={480} y={130} size={50}>
        سوخت کمتر
      </Cartouche>
      <Cartouche t={t} at={25.86} x={170} y={1130} size={40}>
        گرمایش
      </Cartouche>
      <Cartouche t={t} at={26.4} x={790} y={1130} size={40}>
        تولید
      </Cartouche>
    </AbsoluteFill>
  );
};

// 5 · Results: lower cost, lower emissions, cleaner air (27.5–36.85)
export const ResultsScene: React.FC<P> = ({ t }) => {
  const haze = 1 - alive(t, 33.4, 2.4);
  const bloom = alive(t, 33.1, 2.4);
  return (
    <AbsoluteFill>
      <World tx={0} ty={0}>
        <Sky w={960} t={t} />
        <Hills y={880} w={960} />
        <Meadow x={0} y={930} w={960} h={300} seed={11} bloom={bloom} />
        <Stream d="M0 1180C300 1120 600 1200 960 1130" t={t} w={34} />
        <BlossomTree x={120} y={1060} s={1.1} bloom={bloom} seed={6} />
        <Cypress x={250} y={1050} h={260} />
        <Cypress x={720} y={1050} h={260} />
        <BlossomTree x={850} y={1070} s={1.1} bloom={bloom} seed={8} />
        <rect
          x={0}
          y={0}
          width={960}
          height={1220}
          fill="#8E8A82"
          opacity={0.5 * haze}
        />
        {t > 34.5 &&
          [0, 1, 2].map((i) => (
            <Bird
              key={i}
              x={(((t - 34.5) * 120 + i * 140) % 1100) - 80}
              y={160 + i * 40}
              t={t + i}
              s={1.2}
            />
          ))}
        <Shamseh x={480} y={210} r={120} t={t} at={28.78} label="هزینهٔ کمتر" />
        <Shamseh
          x={480}
          y={500}
          r={135}
          t={t}
          at={30.1}
          label="انتشار کمتر"
          sub="آلاینده‌ها و|گازهای گلخانه‌ای"
        />
        <Shamseh
          x={480}
          y={790}
          r={120}
          t={t}
          at={34.24}
          label="هوای پاک‌تر"
          sub="محیط زیست پاک‌تر"
        />
      </World>
    </AbsoluteFill>
  );
};

// 6 · A decision inside the engine room reaches the air outside (36.85–45.9)
export const WallsScene: React.FC<P> = ({ t }) => {
  const s = kf(t, [43.6, 44.8], [1, 0.5]);
  const tx = kf(t, [40.3, 42.4], [-950, 0]);
  const ty = kf(t, [43.6, 44.8], [0, (PANEL.h - PANEL.h * 0.5) / 2]);
  const lever = kf(t, [38.3, 38.9], [-40, 40]);
  const ripple = Math.max(0, t - 40.94);
  return (
    <AbsoluteFill>
      <World tx={tx} ty={ty} s={s}>
        {/* Outside: garden and people */}
        <Sky w={900} t={t} />
        <Hills y={430} w={900} />
        <Meadow x={0} y={470} w={900} h={760} seed={13} />
        <BlossomTree x={130} y={900} s={1.2} seed={3} />
        <Cypress x={300} y={880} h={300} />
        <Figure x={450} y={1000} s={1.5} robe={H.verm} arm={5} />
        <Figure x={560} y={1010} s={1.4} robe={H.lapis} arm={10} flip />
        <Figure x={690} y={995} s={1.5} robe={H.turq} arm={15} />
        {t > 43.8 &&
          [450, 560, 690].map((x, i) => (
            <path
              key={x}
              d={`M${x - 10} ${880 - ((t - 43.8 + i * 0.3) % 1.5) * 60}c-20 -10 -20 -30 0 -40s20 -30 0 -40`}
              fill="none"
              stroke={H.lapis}
              strokeWidth={3}
              opacity={0.6}
            />
          ))}
        {/* Ripples passing through the wall */}
        {ripple > 0 &&
          [0, 1, 2].map((i) => {
            const r = ((ripple + i * 0.6) % 1.8) * 380;
            return (
              <path
                key={i}
                d={`M900 ${700 - r}A${r} ${r} 0 0 0 900 ${700 + r}`}
                fill="none"
                stroke={H.gold}
                strokeWidth={5}
                opacity={Math.max(0, 1 - r / 700)}
              />
            );
          })}
        {/* The wall */}
        <rect
          x={900}
          y={0}
          width={110}
          height={1220}
          fill={H.ochre}
          stroke={H.ink}
          strokeWidth={2}
        />
        {Array.from({ length: 30 }, (_, r) => (
          <path
            key={r}
            d={`M900 ${r * 42}H1010`}
            stroke="#A8703A"
            strokeWidth={2}
          />
        ))}
        <rect
          x={900}
          y={520}
          width={110}
          height={18}
          fill={H.turq}
          stroke={H.gold}
          strokeWidth={2}
        />
        {/* Inside: the engine room */}
        <rect x={1010} y={0} width={900} height={1220} fill="#30406F" />
        <rect x={1010} y={0} width={900} height={50} fill={H.lapisD} />
        <path d="M1010 1000H1910" stroke={H.gold} strokeWidth={4} />
        <Gear x={1250} y={780} r={90} angle={t * 30} />
        <Gear x={1380} y={660} r={48} angle={-t * 56} color={H.turqL} />
        <path
          d="M1100 560H1600V860M1700 560V1000"
          fill="none"
          stroke={H.gold}
          strokeWidth={8}
        />
        <path
          d={`M1560 1000L${1560 + Math.sin((lever * Math.PI) / 180) * 120} ${1000 - Math.cos((lever * Math.PI) / 180) * 120}`}
          stroke={H.goldL}
          strokeWidth={10}
          strokeLinecap="round"
        />
        <circle cx={1560} cy={1000} r={14} fill={H.gold} />
        <circle
          cx={1560 + Math.sin((40 * Math.PI) / 180) * 120}
          cy={1000 - Math.cos((40 * Math.PI) / 180) * 120}
          r={40 * alive(t, 38.9, 0.4)}
          fill="none"
          stroke={H.goldL}
          strokeWidth={4}
          opacity={1 - alive(t, 39.4, 0.6)}
        />
        <Figure
          x={1500}
          y={1000}
          s={1.6}
          robe={H.verm}
          arm={kf(t, [38.3, 38.9], [20, 70])}
        />
      </World>
      <Cartouche t={t} at={37.4} x={480} y={100} out={40.3} size={44}>
        تصمیمی داخل موتورخانه
      </Cartouche>
      <Cartouche t={t} at={41.44} x={480} y={100} out={43.5} size={44}>
        بیرون از دیوارها
      </Cartouche>
      <Cartouche t={t} at={43.88} x={480} y={1110} size={42}>
        هوایی که همه نفس می‌کشیم
      </Cartouche>
    </AbsoluteFill>
  );
};

// 7 · Economic value: eligible, measured, verified → a saving certificate (45.9–57.4)
export const CertScene: React.FC<P> = ({ t }) => {
  const unroll = kf(t, [49.3, 50.6], [0, 1]);
  const top = 200;
  const hgt = 90 + unroll * 820;
  const rows = [
    { at: 50.28, label: "طرح واجد شرایط", y: 520 },
    { at: 51.96, label: "اندازه‌گیری", y: 640 },
    { at: 52.88, label: "تأیید", y: 760 },
  ];
  const seal = alive(t, 55.6, 0.25);
  return (
    <AbsoluteFill>
      <World tx={0} ty={0}>
        <rect x={0} y={0} width={960} height={1220} fill={H.turq} />
        <rect
          x={30}
          y={30}
          width={900}
          height={1160}
          fill="none"
          stroke={H.gold}
          strokeWidth={4}
        />
        <rect
          x={50}
          y={50}
          width={860}
          height={1120}
          fill="none"
          stroke={H.goldL}
          strokeWidth={2}
          strokeDasharray="10 8"
        />
        <BlossomTree x={110} y={1150} s={0.9} seed={5} />
        <BlossomTree x={850} y={1150} s={0.9} seed={9} />
        <Alive t={t} at={45.98} d={0.8}>
          <g>
            <rect
              x={210}
              y={top}
              width={540}
              height={hgt}
              fill={H.ivory}
              stroke={H.gold}
              strokeWidth={5}
            />
            <rect
              x={185}
              y={top - 22}
              width={590}
              height={26}
              rx={13}
              fill={H.lapis}
              stroke={H.gold}
              strokeWidth={3}
            />
            <rect
              x={185}
              y={top + hgt - 4}
              width={590}
              height={26}
              rx={13}
              fill={H.lapis}
              stroke={H.gold}
              strokeWidth={3}
            />
            {unroll > 0.25 && (
              <g opacity={alive(t, 49.8, 0.6)}>
                <path
                  d="M290 250H670V330Q480 420 290 330Z"
                  fill={H.lapis}
                  stroke={H.gold}
                  strokeWidth={4}
                />
                <path
                  d="M320 270H640"
                  stroke={H.goldL}
                  strokeWidth={3}
                  strokeDasharray="6 6"
                />
                <text
                  x={480}
                  y={325}
                  textAnchor="middle"
                  direction="rtl"
                  fontFamily={NASTALIQ}
                  fontSize={40}
                  fontWeight={700}
                  fill={H.ivory}
                  opacity={alive(t, 54.84, 0.6)}
                >
                  گواهی صرفه‌جویی برق
                </text>
              </g>
            )}
            {rows.map((r) =>
              unroll > 0.5 ? (
                <g key={r.label}>
                  <text
                    x={640}
                    y={r.y}
                    textAnchor="end"
                    direction="rtl"
                    fontSize={44}
                    fontWeight={900}
                    fill={H.ink}
                    opacity={alive(t, r.at - 0.1, 0.4)}
                  >
                    {r.label}
                  </text>
                  <Inked
                    d={circ(300, r.y - 14, 26)}
                    t={t}
                    at={r.at - 0.3}
                    dur={0.4}
                    stroke={H.gold}
                    w={4}
                  />
                  <Inked
                    d={`M286 ${r.y - 14}l10 12l20 -26`}
                    t={t}
                    at={r.at}
                    dur={0.3}
                    stroke={H.verm}
                    w={6}
                  />
                </g>
              ) : null,
            )}
            {unroll > 0.9 && (
              <path
                d="M260 850H700"
                stroke={H.gold}
                strokeWidth={2}
                strokeDasharray="4 6"
              />
            )}
            {seal > 0 && (
              <g
                transform={`translate(330 960) scale(${1.6 - 0.6 * seal}) rotate(-12)`}
                opacity={Math.min(1, seal * 1.5) * 0.92}
              >
                <circle r={62} fill="none" stroke={H.verm} strokeWidth={7} />
                <circle r={48} fill="none" stroke={H.verm} strokeWidth={3} />
                <text
                  textAnchor="middle"
                  y={12}
                  fontSize={34}
                  fontWeight={900}
                  fill={H.verm}
                  direction="rtl"
                >
                  تأیید
                </text>
              </g>
            )}
          </g>
        </Alive>
      </World>
      <Cartouche t={t} at={47.02} x={480} y={95} size={46}>
        ارزش اقتصادی
      </Cartouche>
    </AbsoluteFill>
  );
};

// 8 · Two uses: settle part of the power bill, or sell on the energy exchange (57.4–66.2)
export const PathsScene: React.FC<P> = ({ t }) => {
  const right = alive(t, 59.4, 0.6) * (1 - 0.55 * alive(t, 63.4, 0.6));
  const left = 0.45 + 0.55 * alive(t, 63.4, 0.6);
  const bar = alive(t, 61.26, 1.0);
  return (
    <AbsoluteFill>
      <World tx={0} ty={0}>
        <Sky w={960} t={t} />
        <Hills y={420} w={960} color={H.ochre} />
        <Meadow x={0} y={460} w={960} h={760} seed={15} />
        {/* The certificate scroll */}
        <Alive t={t} at={57.5}>
          <rect
            x={400}
            y={160}
            width={160}
            height={210}
            fill={H.ivory}
            stroke={H.gold}
            strokeWidth={4}
          />
          <rect x={385} y={148} width={190} height={16} rx={8} fill={H.lapis} />
          <rect x={385} y={366} width={190} height={16} rx={8} fill={H.lapis} />
          <circle
            cx={480}
            cy={300}
            r={30}
            fill="none"
            stroke={H.verm}
            strokeWidth={5}
          />
          <path d="M430 210H530M430 235H530" stroke={H.ink} strokeWidth={3} />
        </Alive>
        <Inked
          d="M480 390C480 480 700 480 720 600"
          t={t}
          at={58.6}
          dur={0.9}
          stroke={H.gold}
          w={8}
        />
        <Inked
          d="M480 390C480 480 260 480 240 600"
          t={t}
          at={62.9}
          dur={0.9}
          stroke={H.gold}
          w={8}
        />
        {/* Right: the power bill, partly settled */}
        <g opacity={right}>
          <rect
            x={590}
            y={620}
            width={260}
            height={330}
            fill={H.ivory}
            stroke={H.gold}
            strokeWidth={4}
          />
          <text
            x={720}
            y={680}
            textAnchor="middle"
            direction="rtl"
            fontSize={38}
            fontWeight={900}
            fill={H.ink}
          >
            قبض برق
          </text>
          <path
            d="M620 720H820M620 760H820M620 800H780"
            stroke={H.ink}
            strokeWidth={3}
            opacity={0.5}
          />
          <rect
            x={620}
            y={850}
            width={200}
            height={40}
            fill="none"
            stroke={H.ink}
            strokeWidth={3}
          />
          <rect
            x={620 + 200 * (1 - 0.45 * bar)}
            y={850}
            width={200 * 0.45 * bar}
            height={40}
            fill={H.gold}
          />
        </g>
        {/* Left: the energy exchange as a bazaar arcade */}
        <g opacity={left}>
          <rect
            x={90}
            y={900}
            width={300}
            height={70}
            fill={H.ochre}
            stroke={H.ink}
            strokeWidth={2}
          />
          {[140, 240, 340].map((x) => (
            <path
              key={x}
              d={archPath(x, 900, 80, 260)}
              fill={H.lapisD}
              stroke={H.gold}
              strokeWidth={4}
            />
          ))}
          <rect
            x={90}
            y={620}
            width={300}
            height={22}
            fill={H.turq}
            stroke={H.gold}
            strokeWidth={2}
          />
          <Figure x={140} y={895} s={1.1} robe={H.verm} arm={50} />
          <Figure x={240} y={895} s={1.1} robe={H.goldL} arm={20} flip />
          <Figure x={340} y={895} s={1.1} robe={H.turq} arm={40} />
        </g>
      </World>
      <Cartouche t={t} at={58.34} x={480} y={95} out={60.0} size={44}>
        طبق ضوابط
      </Cartouche>
      <Cartouche t={t} at={60.08} x={710} y={1080} size={36}>
        تسویهٔ بخشی از هزینهٔ برق
      </Cartouche>
      <Cartouche t={t} at={64.8} x={250} y={1080} size={36}>
        فروش در بورس انرژی
      </Cartouche>
    </AbsoluteFill>
  );
};

// 9 · One arrow, two targets (66.2–80.6)
export const ArcherScene: React.FC<P> = ({ t }) => {
  const draw = kf(t, [67.0, 69.3], [0, 1]) * (t < 69.44 ? 1 : 0);
  const A = { x: 820 - 46 * 1.6, y: 1000 - 60 * 1.6 };
  const C2 = { x: 190, y: 560 };
  const fly = kf(t, [69.44, 70.4], [0, 1]);
  const ax = A.x + (C2.x - A.x) * fly;
  const ay = A.y + (C2.y - A.y) * fly;
  const ang = (Math.atan2(C2.y - A.y, C2.x - A.x) * 180) / Math.PI;
  const T1 = { x: A.x + (C2.x - A.x) * 0.4, y: A.y + (C2.y - A.y) * 0.4 };
  const hit1 = alive(t, 69.82, 0.3);
  const hit2 = alive(t, 70.4, 0.3);
  const Target: React.FC<{ x: number; y: number; hit: number }> = ({
    x,
    y,
    hit,
  }) => (
    <g>
      <path d={`M${x} ${y + 70}V${y + 210}`} stroke="#5A3B22" strokeWidth={8} />
      {[70, 52, 34, 16].map((r, i) => (
        <circle
          key={r}
          cx={x}
          cy={y}
          r={r}
          fill={[H.ivory, H.lapis, H.ivory, H.verm][i]}
          stroke={H.gold}
          strokeWidth={3}
        />
      ))}
      <circle
        cx={x}
        cy={y}
        r={90 * hit}
        fill="none"
        stroke={H.goldL}
        strokeWidth={5}
        opacity={1 - hit}
      />
    </g>
  );
  return (
    <AbsoluteFill>
      <World tx={0} ty={0}>
        <Sky w={960} t={t} />
        <Hills y={430} w={960} />
        <Meadow x={0} y={470} w={960} h={760} seed={17} />
        <Stream d="M0 1180C300 1120 600 1200 960 1140" t={t} w={34} />
        <Cypress x={60} y={1060} h={280} />
        <BlossomTree x={900} y={1150} s={0.9} seed={7} />
        <Target x={T1.x} y={T1.y} hit={hit1} />
        <Target x={C2.x} y={C2.y} hit={hit2} />
        <Archer x={820} y={1000} s={1.6} draw={draw} />
        {t >= 69.44 && (
          <g transform={`translate(${ax} ${ay}) rotate(${ang})`}>
            <path
              d="M-70 0H10M10 0L-6 -8M10 0L-6 8M-70 0l-12 -8M-70 0l-12 8"
              stroke={H.ink}
              strokeWidth={4}
              fill="none"
              strokeLinecap="round"
            />
          </g>
        )}
        {t > 72 &&
          [0, 1].map((i) => (
            <Bird
              key={i}
              x={(((t - 72) * 90 + i * 160) % 1100) - 60}
              y={150 + i * 50}
              t={t + i}
              s={1.2}
            />
          ))}
      </World>
      <Cartouche t={t} at={68.96} x={480} y={95} out={71.0} size={60} nastaliq>
        با یک تیر، دو نشان
      </Cartouche>
      <Cartouche t={t} at={71.46} x={T1.x} y={T1.y + 140} size={38}>
        محیط زیست سالم‌تر
      </Cartouche>
      <Cartouche t={t} at={74.1} x={250} y={700} size={32} tone="ivory">
        کاهش هزینه
      </Cartouche>
      <Cartouche t={t} at={75.62} x={250} y={775} size={32} tone="ivory">
        معاملهٔ گواهی
      </Cartouche>
      <Cartouche t={t} at={77.58} x={240} y={430} size={38}>
        فرصت کسب بازدهی
      </Cartouche>
    </AbsoluteFill>
  );
};

// 10 · Motto (80.6–end)
export const MottoScene: React.FC<P> = ({ t }) => (
  <AbsoluteFill>
    <World tx={0} ty={0}>
      <rect x={0} y={0} width={960} height={1220} fill={H.ivory} />
      <rect
        x={40}
        y={40}
        width={880}
        height={1140}
        fill="none"
        stroke={H.gold}
        strokeWidth={6}
      />
      <rect
        x={60}
        y={60}
        width={840}
        height={1100}
        fill="none"
        stroke={H.lapis}
        strokeWidth={3}
      />
      <Meadow x={60} y={980} w={840} h={180} seed={19} />
      <Cypress x={150} y={1060} h={240} />
      <BlossomTree x={480} y={1080} s={1} seed={11} />
      <Cypress x={810} y={1060} h={240} />
      <Shamseh
        x={300}
        y={680}
        r={150}
        t={t}
        at={82.24}
        label="محیط زیست"
        pre="برای"
      />
      <Shamseh
        x={660}
        y={680}
        r={150}
        t={t}
        at={84.12}
        label="سرمایه"
        pre="برای"
      />
    </World>
    <Cartouche t={t} at={80.72} x={480} y={330} size={88} nastaliq>
      بهینه‌سازی انرژی
    </Cartouche>
  </AbsoluteFill>
);
