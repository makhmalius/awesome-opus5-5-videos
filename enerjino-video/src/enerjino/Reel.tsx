import React from "react";
import {AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {Audio} from "@remotion/media";
import {CAPTIONS, DURATION_S, LOGO_AT, SCENES} from "./timeline";
import {Background, C, Scene, fontFamily, ramp} from "./ui";
import {
  CertScene,
  DataScene,
  EndScene,
  FundScene,
  FutureScene,
  IndustryScene,
  NahalScene,
  PowerScene,
} from "./scenes";

const Captions: React.FC<{t: number}> = ({t}) => {
  const c = CAPTIONS.find((x) => t >= x.from - 0.05 && t < x.to + 0.15);
  if (!c) return null;
  const o = Math.min(ramp(t, c.from - 0.05, 0.15), 1 - ramp(t, c.to, 0.15));
  return (
    <div
      style={{
        position: "absolute",
        left: 90,
        right: 90,
        top: 1440,
        textAlign: "center",
        opacity: o,
      }}
    >
      <div
        style={{
          display: "inline-block",
          maxWidth: 900,
          background: "rgba(52,47,48,0.94)",
          borderRight: `6px solid ${C.yellow}`,
          borderRadius: 14,
          padding: "14px 30px",
          color: C.white,
          fontSize: 46,
          fontWeight: 500,
          lineHeight: 1.65,
          textAlign: "center",
          textWrap: "balance",
        }}
      >
        {c.text}
      </div>
    </div>
  );
};

export const EnerjinoReel: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const S = SCENES;
  return (
    <AbsoluteFill style={{fontFamily, direction: "rtl", background: C.charcoal}}>
      <Background t={t} />
      <Scene t={t} start={S.industry} end={S.power}><IndustryScene t={t} /></Scene>
      <Scene t={t} start={S.power} end={S.fund}><PowerScene t={t} /></Scene>
      <Scene t={t} start={S.fund} end={S.cert}><FundScene t={t} /></Scene>
      <Scene t={t} start={S.cert} end={S.nahal}><CertScene t={t} /></Scene>
      <Scene t={t} start={S.nahal} end={S.data}><NahalScene t={t} /></Scene>
      <Scene t={t} start={S.data} end={S.future}><DataScene t={t} /></Scene>
      <Scene t={t} start={S.future} end={S.end}><FutureScene t={t} /></Scene>
      <Scene t={t} start={S.end} end={DURATION_S + 1}><EndScene t={t} logoAt={LOGO_AT} /></Scene>
      <Captions t={t} />
      <Audio src={staticFile("audio/narration.mp3")} />
      <Audio src={staticFile("audio/music.mp3")} volume={0.9} />
    </AbsoluteFill>
  );
};
