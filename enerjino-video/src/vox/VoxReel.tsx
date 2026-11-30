import React from "react";
import {
  AbsoluteFill,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import { CAPTIONS, DURATION_S, LOGO_AT, SCENES } from "../enerjino/timeline";
import { C, fontFamily, ramp } from "../enerjino/ui";
import { Grain, INK } from "./kit";
import { SfxTrack } from "./sfx";
import {
  CertV,
  DataV,
  EndV,
  FundV,
  FutureV,
  IndustryV,
  NahalV,
  PowerV,
  VScene,
} from "./scenes";

const Captions: React.FC<{ t: number }> = ({ t }) => {
  const c = CAPTIONS.find((x) => t >= x.from - 0.05 && t < x.to + 0.15);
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
          background: INK,
          color: "#FFFDF8",
          fontSize: 46,
          fontWeight: 500,
          lineHeight: 1.65,
          padding: "12px 30px",
          borderBottom: `6px solid ${C.yellow}`,
          textWrap: "balance",
        }}
      >
        {c.text}
      </div>
    </div>
  );
};

/** Explainer-style (paper collage) version of the vertical reel. */
export const EnerjinoReelCollage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const S = SCENES;
  return (
    <AbsoluteFill style={{ fontFamily, direction: "rtl", background: INK }}>
      <VScene t={t} start={S.industry} end={S.power}>
        <IndustryV t={t} />
      </VScene>
      <VScene t={t} start={S.power} end={S.fund}>
        <PowerV t={t} />
      </VScene>
      <VScene t={t} start={S.fund} end={S.cert}>
        <FundV t={t} />
      </VScene>
      <VScene t={t} start={S.cert} end={S.nahal}>
        <CertV t={t} />
      </VScene>
      <VScene t={t} start={S.nahal} end={S.data}>
        <NahalV t={t} />
      </VScene>
      <VScene t={t} start={S.data} end={S.future}>
        <DataV t={t} />
      </VScene>
      <VScene t={t} start={S.future} end={S.end}>
        <FutureV t={t} />
      </VScene>
      <VScene t={t} start={S.end} end={DURATION_S + 1}>
        <EndV t={t} logoAt={LOGO_AT} />
      </VScene>
      <Grain />
      <Captions t={t} />
      <Audio src={staticFile("audio/narration.mp3")} />
      <Audio src={staticFile("audio/music.mp3")} volume={0.75} />
      <SfxTrack totalSeconds={DURATION_S} />
    </AbsoluteFill>
  );
};
