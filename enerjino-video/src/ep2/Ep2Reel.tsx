import React from "react";
import {
  AbsoluteFill,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import { fontFamily } from "../enerjino/ui";
import { Captions, Grain, INK, LogoSheet } from "../vox/kit";
import { VScene } from "../vox/scenes";
import { Cue, MARK, POP, SLAP, SfxTrack, WHOOSH } from "../vox/sfx";
import {
  EP2_CAPTIONS,
  EP2_DURATION_S,
  EP2_LOGO_AT,
  EP2_SCENES as S,
} from "./timeline";
import {
  AssetScene,
  CertScene,
  EnerjinoScene,
  FactoryScene,
  HeatScene,
  TaglineScene,
  TimeScene,
  VerifyScene,
} from "./scenes";

const EP2_CUES: Cue[] = [
  { src: "sfx/factory.mp3", at: 8.5, vol: 0.22 },
  ...[
    0.0, 1.9, 3.5, 8.62, 11.38, 14.4, 23.4, 29.4, 31.8, 41.3, 45.66, 46.42,
    50.78, 53.8, 58.9,
  ].map((at) => ({
    src: SLAP,
    at,
    vol: 0.42,
    len: 0.9,
  })),
  ...[0.9, 4.74, 9.5, 16.1, 17.5, 18.36, 30.44, 34.52, 47.42, 56.08].map(
    (at) => ({ src: POP, at, vol: 0.3 }),
  ),
  ...[6.5, 14.7, 20.88, 24.04, 25.26, 38.3, 41.2, 48.6, 62.4].map((at) => ({
    src: MARK,
    at,
    vol: 0.26,
    len: 0.75,
  })),
  ...[6.02, 14.22, 22.72, 31.67, 40.87, 48.22, 58.67, EP2_LOGO_AT - 0.05].map(
    (at) => ({ src: WHOOSH, at, vol: 0.34 }),
  ),
  { src: "sfx/stamp.mp3", at: 18.8, vol: 0.55 },
  { src: "sfx/logo-reveal.mp3", at: EP2_LOGO_AT + 0.35, vol: 0.45 },
];

/** Episode 2: energy-saving certificates (same paper-collage series look as episode 1). */
export const EnerjinoEp2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  return (
    <AbsoluteFill style={{ fontFamily, direction: "rtl", background: INK }}>
      <VScene t={t} start={S.heat} end={S.factory}>
        <HeatScene t={t} />
      </VScene>
      <VScene t={t} start={S.factory} end={S.verify}>
        <FactoryScene t={t} />
      </VScene>
      <VScene t={t} start={S.verify} end={S.cert}>
        <VerifyScene t={t} />
      </VScene>
      <VScene t={t} start={S.cert} end={S.asset}>
        <CertScene t={t} />
      </VScene>
      <VScene t={t} start={S.asset} end={S.time}>
        <AssetScene t={t} />
      </VScene>
      <VScene t={t} start={S.time} end={S.enerjino}>
        <TimeScene t={t} />
      </VScene>
      <VScene t={t} start={S.enerjino} end={S.tagline}>
        <EnerjinoScene t={t} />
      </VScene>
      <VScene t={t} start={S.tagline} end={EP2_DURATION_S + 1}>
        <TaglineScene t={t} />
        <LogoSheet t={t} at={EP2_LOGO_AT} />
      </VScene>
      <Grain />
      <Captions t={t} captions={EP2_CAPTIONS} />
      <Audio src={staticFile("ep2/narration.mp3")} />
      <Audio src={staticFile("ep2/music.mp3")} volume={0.75} />
      <SfxTrack totalSeconds={EP2_DURATION_S} cues={EP2_CUES} />
    </AbsoluteFill>
  );
};
