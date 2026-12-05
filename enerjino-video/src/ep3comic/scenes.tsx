// Episode 3 as a comic book: each narration beat is a page whose panels slam in on cue.
import React from "react";
import { AbsoluteFill } from "remotion";
import {
  BigArrow,
  Box,
  Burst,
  Char,
  Coins,
  Factory,
  Gear,
  Ink,
  K,
  Panel,
  PanelVideo,
  Pylon,
  Shout,
  Speed,
  Tree,
  kf,
  lin,
  pop,
} from "./kit";

type P = { t: number };

// 1 · The chimney, and a better machine kilometres away (0–7.7)
export const HookPage: React.FC<P> = ({ t }) => {
  const smoke = kf(t, [6.3, 7.4], [1, 0.25]);
  const spin = t * 50 + Math.max(0, t - 6.24) * 260;
  return (
    <AbsoluteFill>
      <Panel
        t={t}
        at={0}
        x={40}
        y={40}
        w={1000}
        h={860}
        bg={K.sky}
        dots="#2C86C8"
      >
        <Ink w={1000} h={860}>
          <rect
            y={690}
            width={1000}
            height={170}
            fill={K.green}
            stroke={K.ink}
            strokeWidth={6}
          />
          <Factory x={430} y={720} s={1.35} smoke={smoke} t={t} />
        </Ink>
        <Shout
          t={t}
          at={0.6}
          x={700}
          y={260}
          size={110}
          rot={10}
          color="#FFFFFF"
        >
          پـــــف!
        </Shout>
      </Panel>
      <Panel
        t={t}
        at={3.6}
        x={60}
        y={940}
        w={600}
        h={460}
        bg="#FFE9A8"
        dots="#E8A800"
        rot={-2}
      >
        <Ink w={600} h={460}>
          <Speed
            cx={300}
            cy={210}
            t={t}
            n={22}
            r0={150}
            r1={600}
            opacity={0.6}
          />
          <rect
            y={370}
            width={600}
            height={90}
            fill={K.green}
            stroke={K.ink}
            strokeWidth={6}
          />
          <Gear x={300} y={210} r={105} angle={spin} />
        </Ink>
      </Panel>
      <Box t={t} at={4.0} x={360} y={950} size={40}>
        کیلومترها دورتر…
      </Box>
      <Panel
        t={t}
        at={5.3}
        x={690}
        y={960}
        w={340}
        h={440}
        bg={K.red}
        dots="#9E120B"
        rot={2}
      >
        <Char t={t} at={5.4} src="tech-wrench" x={50} bottom={450} h={420} />
      </Panel>
      <Burst t={t} at={6.24} x={520} y={1240} r={90} text="بهتر!" size={52} />
    </AbsoluteFill>
  );
};

// 2 · "How?!" and the plant optimising its equipment (7.7–16.7)
export const HowPage: React.FC<P> = ({ t }) => {
  const spin = t * 30 + Math.max(0, t - 11.92) * 140;
  return (
    <AbsoluteFill>
      <Panel t={t} at={7.7} x={40} y={40} w={1000} h={700} bg={K.yellow}>
        <PanelVideo at={7.7} w={980} h={680} />
        <Char t={t} at={7.8} src="eng-papers" x={20} bottom={700} h={520} />
        <Shout t={t} at={7.88} x={560} y={340} size={96}
          rot={-4}
          color={K.red}
        >
          می‌گی چطور؟!
        </Shout>
      </Panel>
      <Panel
        t={t}
        at={9.28}
        x={40}
        y={770}
        w={1000}
        h={650}
        bg={K.sky}
        dots="#2C86C8"
      >
        <Ink w={1000} h={650}>
          <Gear x={760} y={230} r={140} angle={spin} color="#FFE14D" />
          <Gear x={930} y={420} r={80} angle={-spin * 1.7} color={K.orange} />
          <path d="M0 520H1000" stroke={K.ink} strokeWidth={8} />
          <rect y={520} width={1000} height={130} fill="#7C8EA3" />
        </Ink>
        <Char t={t} at={9.5} src="tech-laptop" x={40} bottom={640} h={600} />
      </Panel>
      <Burst
        t={t}
        at={11.92}
        x={780}
        y={880}
        r={130}
        text="بهینه‌سازی!"
        size={46}
      />
      <Burst t={t} at={14.66} x={840} y={1110}
        r={110}
        text="برق کمتر!"
        size={44}
        color={K.yellow}
        rot={6}
      />
      <Burst t={t} at={15.1} x={840} y={1320}
        r={110}
        text="گاز کمتر!"
        size={44}
        color={K.sky}
        rot={-8}
      />
    </AbsoluteFill>
  );
};

// 3 · Less strain on the grid, less generation in fuel-fired plants (16.7–23.0)
export const GridPage: React.FC<P> = ({ t }) => {
  const strain = 1 - lin(t, 17.8, 0.9);
  const smoke = kf(t, [21.3, 22.6], [1, 0.25]);
  const wire = (x1: number, x2: number, k: number) => {
    const sag = 60 + Math.sin(t * 22 + k) * 26 * strain;
    return (
      <path
        key={k}
        d={`M${x1} 250Q${(x1 + x2) / 2} ${250 + sag} ${x2} 250`}
        fill="none"
        stroke={strain > 0.3 ? K.red : K.ink}
        strokeWidth={8 + strain * 4}
      />
    );
  };
  return (
    <AbsoluteFill>
      <Panel
        t={t}
        at={16.7}
        x={40}
        y={40}
        w={1000}
        h={660}
        bg={K.sky}
        dots="#2C86C8"
      >
        <Ink w={1000} h={660}>
          <rect
            y={560}
            width={1000}
            height={100}
            fill={K.green}
            stroke={K.ink}
            strokeWidth={6}
          />
          {wire(-40, 170, 0)}
          {wire(170, 500, 1)}
          {wire(500, 830, 2)}
          {wire(830, 1060, 3)}
          <Pylon x={170} y={600} h={380} />
          <Pylon x={500} y={600} h={380} />
          <Pylon x={830} y={600} h={380} />
        </Ink>
        <Shout
          t={t}
          at={16.9}
          x={500}
          y={130}
          size={80}
          rot={-4}
          color={K.red}
          out={18.1}
        >
          زززززز!
        </Shout>
      </Panel>
      <Burst t={t} at={18.26} x={540} y={620} r={185} text="فشار کمتر روی شبکه!" size={40}
      />
      <Panel
        t={t}
        at={19.82}
        x={40}
        y={730}
        w={1000}
        h={690}
        bg="#BFBFBF"
        dots="#6E6E6E"
      >
        <Ink w={1000} h={690}>
          <rect
            y={580}
            width={1000}
            height={110}
            fill={K.green}
            stroke={K.ink}
            strokeWidth={6}
          />
          <Factory x={420} y={600} s={1.1} smoke={smoke} t={t} stacks={2} />
        </Ink>
        <Char t={t} at={21.0} src="tech-arms" x={760} bottom={690} h={560} />
      </Panel>
      <Box t={t} at={21.74} x={330} y={790} size={40}>
        تولید کمتر در نیروگاه سوختی
      </Box>
    </AbsoluteFill>
  );
};

// 4 · Less gas burnt for heating and production (23.0–27.5)
export const GasPage: React.FC<P> = ({ t }) => {
  const fire = kf(t, [24.7, 26.3], [1, 0.3]);
  const flame = (k: number, c: string, s: number) => {
    const wob = Math.sin(t * 10 + k) * 10;
    const fh = 360 * s * (0.3 + 0.7 * fire);
    return (
      <path
        key={k}
        d={`M${420 - 120 * s} 640C${420 - 140 * s} ${640 - fh * 0.5} ${420 + wob} ${640 - fh * 0.6} ${420 + wob * 0.5} ${640 - fh}C${420 + 60 * s + wob} ${640 - fh * 0.6} ${420 + 140 * s} ${640 - fh * 0.5} ${420 + 120 * s} 640Z`}
        fill={c}
        stroke={K.ink}
        strokeWidth={6}
      />
    );
  };
  return (
    <AbsoluteFill>
      <Panel
        t={t}
        at={23.0}
        x={40}
        y={40}
        w={1000}
        h={880}
        bg="#7A2E1E"
        dots="#4A1A10"
      >
        <Ink w={1000} h={880}>
          <path
            d="M150 700V330Q150 120 420 120Q690 120 690 330V700Z"
            fill={K.brick}
            stroke={K.ink}
            strokeWidth={8}
          />
          <path
            d="M230 700V360Q230 220 420 220Q610 220 610 360V700Z"
            fill={K.ink}
          />
          {flame(1, K.red, 1)}
          {flame(2, K.orange, 0.72)}
          {flame(3, K.yellow, 0.42)}
          <rect
            y={700}
            width={1000}
            height={180}
            fill="#5A4636"
            stroke={K.ink}
            strokeWidth={6}
          />
        </Ink>
        <Char t={t} at={23.3} src="tech-sitting" x={640} bottom={880} h={560} />
      </Panel>
      <Burst
        t={t}
        at={24.74}
        x={420}
        y={150}
        r={130}
        text="سوخت کمتر!"
        size={50}
      />
      <Panel
        t={t}
        at={25.86}
        x={40}
        y={950}
        w={490}
        h={470}
        bg={K.yellow}
        dots="#E8A800"
        rot={-1.5}
      >
        <Ink w={490} h={470}>
          {[0, 1, 2, 3, 4].map((i) => (
            <rect
              key={i}
              x={110 + i * 56}
              y={180}
              width={42}
              height={190}
              rx={18}
              fill="#E9E9E9"
              stroke={K.ink}
              strokeWidth={6}
            />
          ))}
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              d={`M${170 + i * 80} 160c-20 -25 20 -45 0 -70`}
              fill="none"
              stroke={K.red}
              strokeWidth={7}
              opacity={0.35 + 0.65 * fire}
            />
          ))}
        </Ink>
        <Shout
          t={t}
          at={25.9}
          x={245}
          y={420}
          size={56}
          rot={-3}
          color="#FFFFFF"
        >
          گرمایش
        </Shout>
      </Panel>
      <Panel
        t={t}
        at={26.4}
        x={550}
        y={950}
        w={490}
        h={470}
        bg={K.sky}
        dots="#2C86C8"
        rot={1.5}
      >
        <Ink w={490} h={470}>
          <Gear x={245} y={220} r={110} angle={t * 60} />
        </Ink>
        <Shout
          t={t}
          at={26.45}
          x={245}
          y={420}
          size={56}
          rot={3}
          color={K.yellow}
        >
          تولید
        </Shout>
      </Panel>
    </AbsoluteFill>
  );
};

// 5 · Results: lower cost, lower emissions, cleaner air (27.5–36.85)
export const ResultsPage: React.FC<P> = ({ t }) => {
  const clear = lin(t, 33.6, 1.6);
  return (
    <AbsoluteFill>
      <Panel
        t={t}
        at={28.6}
        x={40}
        y={40}
        w={1000}
        h={420}
        bg={K.red}
        dots="#9E120B"
      >
        <Ink w={1000} h={420}>
          <Coins
            x={700}
            y={330}
            n={1 + Math.round(3 * (1 - lin(t, 29.0, 0.8)))}
          />
          <path
            d="M220 90V310M160 250L220 320L280 250"
            stroke={K.ink}
            strokeWidth={26}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M220 90V310M160 250L220 320L280 250"
            stroke="#FFF"
            strokeWidth={12}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Ink>
        <Shout
          t={t}
          at={28.78}
          x={640}
          y={110}
          size={92}
          rot={-5}
          color={K.yellow}
        >
          هزینهٔ کمتر!
        </Shout>
      </Panel>
      <Panel
        t={t}
        at={29.9}
        x={40}
        y={490}
        w={1000}
        h={440}
        bg="#C9C9C9"
        dots="#7A7A7A"
      >
        <Ink w={1000} h={440}>
          <rect
            y={350}
            width={1000}
            height={90}
            fill={K.green}
            stroke={K.ink}
            strokeWidth={6}
          />
          <Factory x={250} y={370} s={0.85} smoke={0.25} t={t} />
        </Ink>
        <Shout
          t={t}
          at={30.1}
          x={680}
          y={130}
          size={84}
          rot={4}
          color="#FFFFFF"
        >
          انتشار کمتر!
        </Shout>
        <Box t={t} at={31.66} x={680} y={290} size={34} rot={-1}>
          آلاینده‌ها و گازهای گلخانه‌ای
        </Box>
      </Panel>
      <Panel
        t={t}
        at={33.6}
        x={40}
        y={960}
        w={1000}
        h={460}
        bg={K.sky}
        dots="#2C86C8"
      >
        <Ink w={1000} h={460}>
          <rect
            y={0}
            width={1000}
            height={460}
            fill="#8E8E8E"
            opacity={0.55 * (1 - clear)}
          />
          <circle
            cx={860}
            cy={110}
            r={70}
            fill={K.yellow}
            stroke={K.ink}
            strokeWidth={7}
            opacity={clear}
          />
          <rect
            y={370}
            width={1000}
            height={90}
            fill={K.green}
            stroke={K.ink}
            strokeWidth={6}
          />
          <Tree x={430} y={390} />
          <Tree x={610} y={390} s={0.85} />
          <Tree x={900} y={400} s={0.9} />
        </Ink>
        <Char t={t} at={34.6} src="eng-bulb" x={10} bottom={470} h={440} />
        <Shout
          t={t}
          at={34.24}
          x={640}
          y={110}
          size={88}
          rot={-4}
          color={K.yellow}
        >
          هوای پاک‌تر!
        </Shout>
      </Panel>
      <Burst
        t={t}
        at={27.64}
        x={170}
        y={120}
        r={95}
        text="نتیجه؟"
        size={48}
        out={29.8}
      />
    </AbsoluteFill>
  );
};

// 6 · A decision inside the engine room reaches the air outside (36.85–45.9)
export const WallsPage: React.FC<P> = ({ t }) => {
  const arrow = kf(t, [40.9, 41.6], [0, 1]);
  return (
    <AbsoluteFill>
      <Panel
        t={t}
        at={36.9}
        x={40}
        y={40}
        w={1000}
        h={1380}
        bg={K.sky}
        dots="#2C86C8"
      >
        <Ink w={1000} h={1380}>
          {/* outside (left) */}
          <rect
            x={0}
            y={1120}
            width={470}
            height={260}
            fill={K.green}
            stroke={K.ink}
            strokeWidth={6}
          />
          <Tree x={120} y={1140} s={1.1} />
          <Tree x={330} y={1150} s={0.9} />
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              d={`M${60 + i * 140} ${420 + i * 90 + Math.sin(t * 2 + i) * 10}c40 -40 80 40 120 0s80 40 120 0`}
              fill="none"
              stroke="#FFF"
              strokeWidth={8}
              opacity={lin(t, 43.7, 0.6)}
              strokeLinecap="round"
            />
          ))}
          {/* the wall */}
          <rect
            x={470}
            y={0}
            width={90}
            height={1380}
            fill={K.brick}
            stroke={K.ink}
            strokeWidth={8}
          />
          {Array.from({ length: 28 }, (_, r) => (
            <g key={r}>
              <path d={`M470 ${r * 50}H560`} stroke={K.ink} strokeWidth={4} />
              <path
                d={`M${r % 2 ? 515 : 492} ${r * 50}V${r * 50 + 50}`}
                stroke={K.ink}
                strokeWidth={4}
              />
            </g>
          ))}
          {/* inside (right) */}
          <rect x={560} y={0} width={440} height={1380} fill="#56657A" />
          <Gear x={760} y={330} r={110} angle={t * 40} color="#FFE14D" />
          <path d="M600 560H960M940 560V1100" stroke={K.ink} strokeWidth={14} />
          <path
            d="M600 560H960M940 560V1100"
            stroke="#C0C7D1"
            strokeWidth={6}
          />
          <rect
            x={560}
            y={1200}
            width={440}
            height={180}
            fill="#3E4A5A"
            stroke={K.ink}
            strokeWidth={6}
          />
          <BigArrow
            x1={900}
            y1={760}
            x2={110}
            y2={760}
            p={arrow}
            color={K.yellow}
            w={54}
          />
        </Ink>
        <Char t={t} at={37.2} src="eng-stool" x={570} bottom={1260} h={620} />
      </Panel>
      <Box t={t} at={37.4} x={800} y={100} size={36}>
        داخل موتورخانه
      </Box>
      <Shout
        t={t}
        at={38.36}
        x={860}
        y={560}
        size={70}
        rot={8}
        color={K.yellow}
        out={40.4}
      >
        کلیک!
      </Shout>
      <Box t={t} at={41.44} x={260} y={100} size={36} rot={2}>
        بیرون از دیوارها
      </Box>
      <Shout
        t={t}
        at={41.0}
        x={290}
        y={690}
        size={74}
        rot={-6}
        color={K.red}
        out={43.4}
      >
        ووووش!
      </Shout>
      <Burst t={t} at={43.88} x={280} y={1000} r={185} text="هوایی که همه نفس می‌کشیم" size={36}
        color="#FFFFFF"
        textColor={K.blue}
      />
    </AbsoluteFill>
  );
};

// 7 · Economic value → eligible, measured, verified → certificate (45.9–57.4)
export const CertPage: React.FC<P> = ({ t }) => {
  const rows = [
    { at: 50.28, label: "طرح واجد شرایط", y: 360 },
    { at: 51.96, label: "اندازه‌گیری", y: 500 },
    { at: 52.88, label: "تأیید", y: 640 },
  ];
  const stamp = pop(t, 55.6, 0.2);
  return (
    <AbsoluteFill>
      <Burst t={t} at={47.02} x={540} y={210} r={200} text="ارزش اقتصادی!" size={50}
      />
      <Panel
        t={t}
        at={49.3}
        x={90}
        y={400}
        w={720}
        h={1000}
        bg={K.cream}
        rot={-1.5}
      >
        <Ink w={720} h={1000}>
          <rect
            x={30}
            y={30}
            width={660}
            height={940}
            fill="none"
            stroke={K.ink}
            strokeWidth={5}
          />
          <rect
            x={30}
            y={30}
            width={660}
            height={170}
            fill={K.red}
            opacity={lin(t, 54.84, 0.3)}
            stroke={K.ink}
            strokeWidth={5}
          />
          {rows.map((r) => (
            <g key={r.label}>
              <rect
                x={540}
                y={r.y - 45}
                width={80}
                height={80}
                fill="#FFF"
                stroke={K.ink}
                strokeWidth={6}
                opacity={lin(t, 49.6, 0.3)}
              />
              <path
                d={`M552 ${r.y - 8}l22 28l44 -60`}
                fill="none"
                stroke={K.red}
                strokeWidth={12}
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
                strokeDasharray="1 1"
                strokeDashoffset={1 - lin(t, r.at, 0.3)}
              />
            </g>
          ))}
          <path
            d="M80 760H640M80 820H560"
            stroke={K.ink}
            strokeWidth={4}
            opacity={0.35}
          />
        </Ink>
        <div
          style={{
            position: "absolute",
            top: 70,
            left: 0,
            right: 0,
            textAlign: "center",
            fontSize: 54,
            fontWeight: 900,
            color: "#FFF",
            opacity: lin(t, 54.84, 0.3),
          }}
        >
          گواهی صرفه‌جویی برق
        </div>
        {rows.map((r) => (
          <div
            key={r.label}
            style={{
              position: "absolute",
              top: r.y - 40,
              right: 210,
              fontSize: 52,
              fontWeight: 900,
              color: K.ink,
              opacity: lin(t, r.at - 0.15, 0.25),
            }}
          >
            {r.label}
          </div>
        ))}
        {stamp > 0 && (
          <div
            style={{
              position: "absolute",
              left: 90,
              top: 760,
              rotate: "-14deg",
              scale: String(2.2 - 1.2 * stamp),
              opacity: Math.min(1, stamp * 2) * 0.92,
              border: `9px solid ${K.red}`,
              borderRadius: 999,
              width: 230,
              height: 230,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: K.red,
              fontSize: 56,
              fontWeight: 900,
            }}
          >
            تأیید
          </div>
        )}
      </Panel>
      <Char t={t} at={50.0} src="eng-laptop" x={600} bottom={1430} h={560} />
    </AbsoluteFill>
  );
};

// 8 · Settle part of the power bill, or sell on the energy exchange (57.4–66.2)
export const PathsPage: React.FC<P> = ({ t }) => {
  const bar = lin(t, 61.26, 1.0);
  return (
    <AbsoluteFill>
      <Panel
        t={t}
        at={57.5}
        x={340}
        y={40}
        w={400}
        h={300}
        bg={K.cream}
        rot={1}
      >
        <Ink w={400} h={300}>
          <rect
            x={60}
            y={40}
            width={280}
            height={220}
            fill="#FFF"
            stroke={K.ink}
            strokeWidth={6}
          />
          <rect
            x={60}
            y={40}
            width={280}
            height={50}
            fill={K.red}
            stroke={K.ink}
            strokeWidth={6}
          />
          <circle
            cx={260}
            cy={200}
            r={40}
            fill="none"
            stroke={K.red}
            strokeWidth={8}
          />
          <path d="M90 130H250M90 165H210" stroke={K.ink} strokeWidth={5} />
        </Ink>
      </Panel>
      <Box t={t} at={58.34} x={540} y={370} size={36}>
        طبق ضوابط
      </Box>
      <svg
        viewBox="0 0 1080 1920"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
        }}
      >
        <BigArrow
          x1={640}
          y1={420}
          x2={800}
          y2={560}
          p={kf(t, [59.0, 59.4], [0, 1])}
          color={K.yellow}
          w={36}
        />
        <BigArrow
          x1={440}
          y1={420}
          x2={280}
          y2={560}
          p={kf(t, [63.0, 63.4], [0, 1])}
          color={K.yellow}
          w={36}
        />
      </svg>
      <Panel
        t={t}
        at={59.4}
        x={560}
        y={590}
        w={480}
        h={830}
        bg={K.yellow}
        dots="#E8A800"
        rot={1.5}
      >
        <Ink w={480} h={830}>
          <rect
            x={70}
            y={120}
            width={340}
            height={470}
            fill="#FFF"
            stroke={K.ink}
            strokeWidth={7}
          />
          <path
            d="M110 260H370M110 310H370M110 360H320"
            stroke={K.ink}
            strokeWidth={6}
            opacity={0.4}
          />
          <rect
            x={110}
            y={450}
            width={260}
            height={60}
            fill="#FFF"
            stroke={K.ink}
            strokeWidth={6}
          />
          <rect
            x={110 + 260 * (1 - 0.45 * bar)}
            y={450}
            width={260 * 0.45 * bar}
            height={60}
            fill={K.green}
            stroke={K.ink}
            strokeWidth={6}
          />
        </Ink>
        <div
          style={{
            position: "absolute",
            top: 140,
            left: 0,
            right: 0,
            textAlign: "center",
            fontSize: 50,
            fontWeight: 900,
          }}
        >
          قبض برق
        </div>
        <Shout t={t} at={61.3} x={240} y={690} size={74} rot={-5} color={K.red}>
          تسویه!
        </Shout>
      </Panel>
      <Box t={t} at={60.08} x={800} y={1380} size={30}>
        تسویهٔ بخشی از هزینهٔ برق
      </Box>
      <Panel
        t={t}
        at={63.4}
        x={40}
        y={590}
        w={480}
        h={830}
        bg={K.blue}
        dots="#123E85"
        rot={-1.5}
      >
        <Ink w={480} h={830}>
          <rect
            x={40}
            y={80}
            width={400}
            height={330}
            fill={K.ink}
            stroke="#FFF"
            strokeWidth={4}
          />
          {[0, 1, 2, 3].map((i) => (
            <path
              key={i}
              d={`M70 ${150 + i * 65}H${410 - ((i * 70) % 160)}`}
              stroke={i % 2 ? K.yellow : K.green}
              strokeWidth={14}
              strokeLinecap="round"
              opacity={lin(t, 63.6 + i * 0.12, 0.3)}
            />
          ))}
        </Ink>
        <Char
          t={t}
          at={63.7}
          src="tech-screwdriver"
          x={120}
          bottom={830}
          h={420}
        />
        <div
          style={{
            position: "absolute",
            top: 20,
            left: 0,
            right: 0,
            textAlign: "center",
            fontSize: 40,
            fontWeight: 900,
            color: "#FFF",
          }}
        >
          بورس انرژی
        </div>
      </Panel>
      <Shout
        t={t}
        at={65.1}
        x={280}
        y={1020}
        size={74}
        rot={6}
        color={K.yellow}
      >
        فروش!
      </Shout>
      <Box t={t} at={64.8} x={280} y={1380} size={30} rot={2}>
        فروش در بورس انرژی
      </Box>
    </AbsoluteFill>
  );
};

// 9 · One arrow, two targets (66.2–80.6)
export const ArcherPage: React.FC<P> = ({ t }) => {
  const A = { x: 960, y: 1180 };
  const T2 = { x: 230, y: 560 };
  const T1 = { x: A.x + (T2.x - A.x) * 0.45, y: A.y + (T2.y - A.y) * 0.45 };
  const fly = kf(t, [69.44, 70.4], [0, 1]);
  const ax = A.x + (T2.x - A.x) * fly;
  const ay = A.y + (T2.y - A.y) * fly;
  const ang = (Math.atan2(T2.y - A.y, T2.x - A.x) * 180) / Math.PI;
  const target = (x: number, y: number, k: number) => (
    <g key={k} stroke={K.ink} strokeWidth={7}>
      <rect
        x={x - 10}
        y={y + 100}
        width={20}
        height={1180 - y}
        fill="#8A5A2B"
      />
      {[100, 72, 44, 18].map((r, i) => (
        <circle
          key={r}
          cx={x}
          cy={y}
          r={r}
          fill={[K.cream, K.blue, K.cream, K.red][i]}
        />
      ))}
    </g>
  );
  return (
    <AbsoluteFill>
      <Panel
        t={t}
        at={66.3}
        x={40}
        y={40}
        w={1000}
        h={1380}
        bg={K.sky}
        dots="#2C86C8"
      >
        <Ink w={1000} h={1380}>
          <rect
            y={1180}
            width={1000}
            height={200}
            fill={K.green}
            stroke={K.ink}
            strokeWidth={6}
          />
          {target(T1.x, T1.y, 1)}
          {target(T2.x, T2.y, 2)}
          {fly > 0 && (
            <g>
              {[0, 1, 2, 3].map((i) => (
                <path
                  key={i}
                  d={`M${ax + Math.cos((ang * Math.PI) / 180 + Math.PI) * 120} ${ay + Math.sin((ang * Math.PI) / 180 + Math.PI) * 120 + (i - 1.5) * 18}L${ax + Math.cos((ang * Math.PI) / 180 + Math.PI) * 420} ${ay + Math.sin((ang * Math.PI) / 180 + Math.PI) * 420 + (i - 1.5) * 18}`}
                  stroke={K.ink}
                  strokeWidth={5}
                  opacity={0.7}
                />
              ))}
              <g
                transform={`translate(${ax} ${ay}) rotate(${ang})`}
                stroke={K.ink}
                strokeLinecap="round"
              >
                <path d="M-150 0H20" strokeWidth={12} />
                <path d="M20 0L-12 -18M20 0L-12 18" strokeWidth={12} />
                <path
                  d="M-150 0l-26 -20M-150 0l-26 20"
                  strokeWidth={10}
                  stroke={K.red}
                />
              </g>
            </g>
          )}
        </Ink>
        <Char t={t} at={77.6} src="eng-bulb" x={600} bottom={1300} h={480} />
      </Panel>
      <Burst t={t} at={68.96} x={700} y={230} r={215} text="با یک تیر، دو نشان!" size={48}
      />
      <Shout
        t={t}
        at={69.85}
        x={T1.x + 80}
        y={T1.y - 80}
        size={70}
        rot={12}
        color={K.yellow}
      >
        تَق!
      </Shout>
      <Shout
        t={t}
        at={70.4}
        x={T2.x + 110}
        y={T2.y - 60}
        size={70}
        rot={-12}
        color={K.yellow}
      >
        تَق!
      </Shout>
      <Box t={t} at={71.46} x={T1.x + 40} y={T1.y + 180} size={38}>
        محیط زیست سالم‌تر
      </Box>
      <Box t={t} at={74.1} x={T2.x + 60} y={T2.y + 170} size={32} bg="#FFF">
        کاهش هزینه
      </Box>
      <Box
        t={t}
        at={75.62}
        x={T2.x + 60}
        y={T2.y + 260}
        size={32}
        bg="#FFF"
        rot={2}
      >
        معاملهٔ گواهی
      </Box>
      <Box t={t} at={77.58} x={T2.x + 100} y={T2.y - 190} size={40}>
        فرصت کسب بازدهی
      </Box>
    </AbsoluteFill>
  );
};

// 10 · Motto (80.6–end)
export const MottoPage: React.FC<P> = ({ t }) => (
  <AbsoluteFill>
    <Panel t={t} at={80.6} x={40} y={40} w={1000} h={1380} bg={K.yellow}>
      <PanelVideo at={80.6} w={980} h={1360} />
      <Char t={t} at={81.0} src="tech-arms" x={70} bottom={1370} h={560} />
      <Char t={t} at={81.2} src="eng-bulb" x={560} bottom={1370} h={560} />
    </Panel>
    <Shout t={t} at={80.72} x={540} y={560} size={118} rot={-5} color={K.red}>
      بهینه‌سازی انرژی
    </Shout>
    <Burst
      t={t}
      at={82.24}
      x={300}
      y={300}
      r={150}
      text="برای محیط زیست"
      size={44}
      color={K.green}
      textColor="#FFF"
      rot={-8}
    />
    <Burst
      t={t}
      at={84.12}
      x={790}
      y={300}
      r={150}
      text="برای سرمایه"
      size={46}
      color={K.sky}
      textColor={K.yellow}
      rot={7}
    />
  </AbsoluteFill>
);
